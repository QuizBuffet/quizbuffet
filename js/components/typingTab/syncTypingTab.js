// Shows or hides the Typing tab: hidden by the shared side-UI rule (js/utils/sideUiHidden.js)
// and on /skill/typing/ itself, then restacks it under the "More from us" tab.
import { sideUiHidden } from '../../utils/sideUiHidden.js';
import { placeRightStack } from './placeRightStack.js';

export function syncTypingTab() {
  const root = document.getElementById('typing-tab');
  if (!root) return;
  root.hidden = sideUiHidden() || location.pathname.startsWith('/skill/typing');
  placeRightStack();
}
