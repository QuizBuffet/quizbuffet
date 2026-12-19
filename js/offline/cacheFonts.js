// Keeps the page's Google Fonts (the stylesheet this browser was sent and its font files)
// in the shared offline cache, so saved courses keep their look offline. Best effort: on
// any failure the pages fall back to system fonts, exactly as with display=optional.
import { offlineCacheName } from './offlineCacheName.js';

export async function cacheFonts() {
  try {
    const link = document.querySelector('link[href*="fonts.googleapis.com/css2"]');
    if (!link) return;
    const cache = await caches.open(offlineCacheName('core'));
    const res = await fetch(link.href, { mode: 'cors' });
    if (!res.ok) return;
    const css = await res.clone().text();
    await cache.put(link.href, res);
    const urls = [...new Set([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(m => m[1]))];
    await Promise.all(urls.map(async u => {
      if (await cache.match(u)) return;
      const f = await fetch(u, { mode: 'cors' });
      if (f.ok) await cache.put(u, f);
    }));
  } catch (_) { /* fonts are optional */ }
}
