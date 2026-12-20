// Removes a saved course from this device. The shared app shell goes too once no course
// is left, so "Remove from phone" on the last course frees everything it took.
import { offlineCacheName } from './offlineCacheName.js';

export async function removeCourse(slug) {
  await caches.delete(offlineCacheName(slug));
  const left = (await caches.keys()).some(k => k.startsWith('qb-course-'));
  if (!left) await caches.delete(offlineCacheName('core'));
  dispatchEvent(new Event('qb-saved-change')); // the Saved courses tab redraws (renderSavedTab.js)
}
