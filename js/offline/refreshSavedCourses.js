// Quietly brings saved courses up to date when the device is online: compares each saved
// manifest's version with the live one and downloads only what changed (syncCache). Runs at
// most every 6 hours (localStorage qb_offline_checked) and again when the connection returns.
import { listSavedCourses } from './listSavedCourses.js';
import { readSavedMeta } from './readSavedMeta.js';
import { fetchOfflineMeta } from './fetchOfflineMeta.js';
import { syncCache } from './syncCache.js';
import { cacheFonts } from './cacheFonts.js';

const EVERY_MS = 6 * 3600 * 1000;
let running = false;

export async function refreshSavedCourses(force = false) {
  if (running || !navigator.onLine || !('caches' in window)) return;
  const last = Number(localStorage.getItem('qb_offline_checked') || 0);
  if (!force && Date.now() - last < EVERY_MS) return;
  const saved = await listSavedCourses();
  if (!saved.length) return;
  running = true;
  try {
    for (const slug of ['core', ...saved.map(c => c.slug)]) {
      const [live, mine] = await Promise.all([fetchOfflineMeta(slug), readSavedMeta(slug)]);
      // The shared shell is restored even if it went missing; a course only if still saved.
      if ((mine || slug === 'core') && live.version !== mine?.version) await syncCache(slug, live);
    }
    await cacheFonts();
    localStorage.setItem('qb_offline_checked', String(Date.now()));
  } catch (_) {
    // Offline again or a file failed: the old copy stays whole; the next check retries.
  } finally {
    running = false;
  }
}
