// Keeps the page's Google Fonts (the stylesheet this browser was sent and its font files)
// in the shared offline cache, so saved courses keep their look offline. Cert and domain pages
// declare their faces inline (FONT_FACES in build-seo.mjs, no stylesheet link), so their url()s
// are read from the page's <style> blocks; the home page's stylesheet (index.html) is kept too,
// as it was when cert pages linked the same one. Best effort: on any failure the pages fall back
// to system fonts, exactly as with display=optional.
import { offlineCacheName } from './offlineCacheName.js';

const HOME_FONTS_CSS = 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&family=Playfair+Display:ital,wght@0,600;1,400&family=IM+Fell+English+SC&display=optional';
const FILE_RE = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g;

export async function cacheFonts() {
  try {
    const cache = await caches.open(offlineCacheName('core'));
    const link = document.querySelector('link[href*="fonts.googleapis.com/css2"]');
    let text = [...document.querySelectorAll('style')].map(s => s.textContent).join('');
    for (const href of new Set([link?.href, HOME_FONTS_CSS].filter(Boolean))) {
      const res = await fetch(href, { mode: 'cors' });
      if (!res.ok) continue;
      text += await res.clone().text();
      await cache.put(href, res);
    }
    const urls = [...new Set([...text.matchAll(FILE_RE)].map(m => m[1]))];
    await Promise.all(urls.map(async u => {
      if (await cache.match(u)) return;
      const f = await fetch(u, { mode: 'cors' });
      if (f.ok) await cache.put(u, f);
    }));
  } catch (_) { /* fonts are optional */ }
}
