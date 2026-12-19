// Brings a course's cache in line with an offline manifest: downloads only the files that
// are new or whose hash changed since the saved copy, drops files no longer listed, then
// stores the manifest itself last (a half-finished sync keeps the old manifest, so the next
// check simply tries again). onProgress(doneBytes, totalBytes) follows the downloads.
import { offlineCacheName } from './offlineCacheName.js';
import { offlineMetaUrl } from './offlineMetaUrl.js';
import { readSavedMeta } from './readSavedMeta.js';

const PARALLEL = 4;

export async function syncCache(slug, meta, onProgress = () => {}) {
  const prev = await readSavedMeta(slug);
  const had = new Map((prev?.files || []).map(([url, , hash]) => [url, hash]));
  const cache = await caches.open(offlineCacheName(slug));
  const todo = meta.files.filter(([url, , hash]) => had.get(url) !== hash);
  const total = todo.reduce((s, f) => s + f[1], 0);
  let done = 0;
  onProgress(0, total);

  let next = 0;
  const worker = async () => {
    while (next < todo.length) {
      const [url, bytes] = todo[next++];
      const res = await fetch(url, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`${url}: ${res.status}`);
      // Stored as a plain copy: a response that came through a redirect (or through the
      // service worker after one) may not answer a navigation.
      await cache.put(url, new Response(await res.blob(), { headers: res.headers }));
      done += bytes;
      onProgress(done, total);
    }
  };
  await Promise.all(Array.from({ length: Math.min(PARALLEL, todo.length) }, worker));

  const listed = new Set(meta.files.map(f => f[0]));
  for (const url of had.keys()) if (!listed.has(url)) await cache.delete(url);
  await cache.put(offlineMetaUrl(slug), new Response(JSON.stringify(meta), { headers: { 'Content-Type': 'application/json' } }));
}
