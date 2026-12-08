const CACHE = 'qb-v240';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => {
        // Only announce an update when an older cache existed; a first-ever
        // install has nothing to replace, so no "was updated" toast.
        const old = keys.filter(k => k !== CACHE);
        return Promise.all(old.map(k => caches.delete(k))).then(() => old.length > 0);
      })
      .then(hadOld => hadOld ? self.clients.matchAll({ includeUncontrolled: true }) : [])
      .then(clients => clients.forEach(c => c.postMessage({ type: 'SW_UPDATED' })))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  // Don't intercept navigations, let the browser handle HTML directly.
  // This avoids returning a null response if the cache miss occurs offline.
  if (e.request.mode === 'navigate') return;

  // Network-first, cache fallback. Always returns a real Response, never null.
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then(cached =>
        cached || new Response('', { status: 504, statusText: 'Offline' })
      ))
  );
});
