// Saves a course on this device: the shared app shell first (skipped when already current),
// its fonts, then the course itself. onProgress(fraction 0..1). Asks the browser to keep
// the storage (navigator.storage.persist) so a full phone does not silently evict it.
// A first save that fails is removed again, so a half-saved course never shows as saved.
// Fires qb-saved-change on window once saved.
import { fetchOfflineMeta } from './fetchOfflineMeta.js';
import { readSavedMeta } from './readSavedMeta.js';
import { syncCache } from './syncCache.js';
import { cacheFonts } from './cacheFonts.js';
import { offlineCacheName } from './offlineCacheName.js';

export async function saveCourse(slug, onProgress = () => {}) {
  const [core, course, savedCore, wasSaved] = await Promise.all([
    fetchOfflineMeta('core'), fetchOfflineMeta(slug), readSavedMeta('core'), readSavedMeta(slug),
  ]);
  const coreTodo = savedCore?.version === core.version ? 0 : core.bytes;
  const total = coreTodo + course.bytes || 1;
  navigator.storage?.persist?.().catch(() => {});
  try {
    if (coreTodo) await syncCache('core', core, d => onProgress(d / total));
    await cacheFonts();
    await syncCache(slug, course, d => onProgress((coreTodo + d) / total));
  } catch (err) {
    if (!wasSaved) await caches.delete(offlineCacheName(slug));
    throw err;
  }
  onProgress(1);
  dispatchEvent(new Event('qb-saved-change')); // the Saved courses tab redraws (renderSavedTab.js)
  return course;
}
