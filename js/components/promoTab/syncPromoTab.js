// Shows or hides the side tab for the current view, by the shared side-UI rule
// (js/utils/sideUiHidden.js, also used by the quick-search pill and the Roadmaps tab).
import { sideUiHidden } from '../../utils/sideUiHidden.js';

export function syncPromoTab() {
  const root = document.getElementById('promo-tab');
  if (!root) return;
  root.hidden = sideUiHidden();
}
