// Shows or hides the Saved tab: only while at least one course is saved or one test has starred
// questions on this device (data-count, set by drawSavedTab) and the shared side-UI rule (js/utils/sideUiHidden.js) allows
// it; then restacks it under the Roadmaps tab.
import { sideUiHidden } from '../../utils/sideUiHidden.js';
import { placeSideStack } from './placeSideStack.js';

export function syncSavedTab() {
  const root = document.getElementById('saved-tab');
  if (!root) return;
  root.hidden = sideUiHidden() || !(Number(root.dataset.count) > 0);
  placeSideStack();
}
