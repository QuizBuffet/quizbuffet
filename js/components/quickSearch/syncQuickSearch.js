// Shows or hides the quick-search pill for the current view, by the shared side-UI rule
// (js/utils/sideUiHidden.js: hidden during a test and while the cookie banner is open);
// the round top/bottom buttons then go back to their usual corner.
import { sideUiHidden } from '../../utils/sideUiHidden.js';

export function syncQuickSearch() {
  const dock = document.getElementById('qs-dock');
  if (!dock) return;
  const off = sideUiHidden();
  dock.classList.toggle('qs-off', off);
  document.body.classList.toggle('qs-on', !off);
  if (off) dock.querySelector('.qs-sheet')?.setAttribute('hidden', '');
}
