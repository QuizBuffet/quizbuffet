// Shows or hides the Roadmaps tab: the shared side-UI rule (js/utils/sideUiHidden.js), and
// never on the /roadmap/ pages themselves.
import { sideUiHidden } from '../../utils/sideUiHidden.js';

export function syncRoadmapTab() {
  const root = document.getElementById('roadmap-tab');
  if (!root) return;
  root.hidden = sideUiHidden() || location.pathname.startsWith('/roadmap/');
}
