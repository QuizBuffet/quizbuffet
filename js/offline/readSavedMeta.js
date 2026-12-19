// The offline manifest a course was saved with, or null when it is not saved.
import { offlineCacheName } from './offlineCacheName.js';
import { offlineMetaUrl } from './offlineMetaUrl.js';

export async function readSavedMeta(slug) {
  const name = offlineCacheName(slug);
  if (!(await caches.has(name))) return null;
  const res = await (await caches.open(name)).match(offlineMetaUrl(slug));
  return res ? res.json().catch(() => null) : null;
}
