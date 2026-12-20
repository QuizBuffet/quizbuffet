// Reads the courses saved on this device (the same list as /progress/ and the home page) and
// redraws the Saved courses tab with them, keeping it open if it was; closes it when none is left.
import { listSavedCourses } from '../../offline/listSavedCourses.js';
import { savedTabHtml } from './savedTabHtml.js';
import { syncSavedTab } from './syncSavedTab.js';

export async function drawSavedTab(root) {
  const list = await listSavedCourses().catch(() => []);
  const open = list.length > 0 && root.classList.contains('svt-open');
  root.classList.toggle('svt-open', open);
  root.dataset.count = String(list.length);
  root.innerHTML = savedTabHtml(list, open);
  syncSavedTab();
}
