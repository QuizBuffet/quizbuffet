// Reads the courses saved on this device (the same list as /progress/) and the tests with starred
// questions (getAllStarred), and redraws the Saved tab with them, keeping it open if it was;
// closes it when neither is left.
import { listSavedCourses } from '../../offline/listSavedCourses.js';
import { savedTabHtml } from './savedTabHtml.js';
import { syncSavedTab } from './syncSavedTab.js';
import { offlineSupported } from '../../offline/offlineSupported.js';
import { getAllStarred } from '../../storage/getAllStarred.js';

export async function drawSavedTab(root) {
  // Without Cache API and a service worker nothing can be saved; stars still show.
  const list = offlineSupported() ? await listSavedCourses().catch(() => []) : [];
  const stars = getAllStarred();
  const n = list.length + stars.length;
  const open = n > 0 && root.classList.contains('svt-open');
  root.classList.toggle('svt-open', open);
  root.dataset.count = String(n);
  root.innerHTML = savedTabHtml(list, stars, open);
  syncSavedTab();
}
