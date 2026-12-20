const CACHE = 'qb-v240';

// Saved courses ("Save this course", js/offline/): one cache per course plus one shared
// app-shell cache, filled by the page from data/offline/*.json. Their names never equal
// CACHE, and activate keeps them, so a deploy (which renames CACHE) never wipes a student's
// saved courses. See CLAUDE.md "Offline (Save this course)".
const SAVED_PREFIXES = ['qb-course-', 'qb-offline-'];
const isSaved = k => SAVED_PREFIXES.some(p => k.startsWith(p));
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
// How long a slow network gets before a saved copy is served instead (spotty connections).
const SLOW_MS = 4000;

self.addEventListener('install', e => {
  // The offline page, so an unsaved route shows it instead of the browser's error page.
  // Stored as a fresh Response: a redirected one (some servers send /offline.html to /offline)
  // may not answer a navigation.
  e.waitUntil(fetch('/offline.html')
    .then(r => r.ok ? r.blob().then(b => caches.open(CACHE)
      .then(c => c.put('/offline.html', new Response(b, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })))) : null)
    .catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => {
        // Only announce an update when an older app cache existed; a first-ever
        // install has nothing to replace, so no "was updated" toast.
        const old = keys.filter(k => k !== CACHE && !isSaved(k));
        return Promise.all(old.map(k => caches.delete(k))).then(() => old.length > 0);
      })
      .then(hadOld => hadOld ? self.clients.matchAll({ includeUncontrolled: true }) : [])
      .then(clients => clients.forEach(c => c.postMessage({ type: 'SW_UPDATED' })))
  );
  self.clients.claim();
});

// A copy in a saved-course cache ('/x' also finds '/x/'; the query string is ignored so
// '/cert/mix/?mode=daily' and '/css/style.min.css?v=...' find their saved copies).
async function savedMatch(req) {
  const url = new URL(req.url);
  const tries = [req];
  if (url.origin === location.origin && !url.pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(url.pathname)) {
    tries.push(url.origin + url.pathname + '/');
  }
  const keys = (await caches.keys()).filter(isSaved);
  for (const k of keys) {
    const c = await caches.open(k);
    for (const r of tries) {
      const hit = await c.match(r, { ignoreSearch: true });
      if (hit) return hit;
    }
  }
  return null;
}

// Network first. When a saved copy exists, it wins if the phone is offline or the network
// takes longer than SLOW_MS; the network answer still lands in CACHE when it arrives.
async function networkOrSaved(req, store) {
  const saved = await savedMatch(req);
  if (saved && self.navigator && self.navigator.onLine === false) return saved;
  // Assets skip the browser's HTTP cache (GitHub Pages: max-age=600) and revalidate with the server
  // (a 304 when unchanged), so the "updated, Refresh" toast really loads the new deploy's modules.
  const net = (store ? fetch(req, { cache: 'no-cache' }) : fetch(req)).then(res => {
    if (store && res && res.ok) {
      const clone = res.clone();
      caches.open(CACHE).then(c => c.put(req, clone));
    }
    return res;
  });
  if (!saved) return net;
  const slow = new Promise(r => setTimeout(() => r(saved), SLOW_MS));
  return Promise.race([net.catch(() => saved), slow]);
}

async function navigate(req) {
  try {
    return await networkOrSaved(req, false);
  } catch (_) {
    const page = await caches.match('/offline.html', { ignoreSearch: true });
    // A fresh copy: a stored response that came through a redirect may not answer a navigation.
    return page ? new Response(await page.blob(), { headers: { 'Content-Type': 'text/html; charset=utf-8' } }) : Response.error();
  }
}

async function asset(req) {
  try {
    return await networkOrSaved(req, true);
  } catch (_) {
    const cached = await caches.match(req);
    return cached || new Response('', { status: 504, statusText: 'Offline' });
  }
}

async function font(req) {
  try {
    return await fetch(req);
  } catch (_) {
    return (await savedMatch(req)) || Response.error();
  }
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) {
    // Google Fonts: a saved course keeps its fonts, served only when the network fails.
    if (FONT_HOSTS.includes(url.hostname)) e.respondWith(font(e.request));
    return;
  }
  // Pages: network first, then the saved course, then the offline page. Always a real
  // Response (or a network error, exactly as without a service worker).
  if (e.request.mode === 'navigate') { e.respondWith(navigate(e.request)); return; }
  e.respondWith(asset(e.request));
});
