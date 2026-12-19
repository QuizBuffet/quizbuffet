// Progress map and ready meter under the cert hero (#progress-summary): every topic as a tile
// (strong, shaky, weak, just started, not tried), "Practice readiness: about N%" and a one-tap
// drill on the weakest topic. Replaced the old 3-card Weak Spots strip. Draws nothing until the
// visitor has answered a question on this cert. See js/components/progressMap/.
import { renderProgressMap } from '../../components/progressMap/renderProgressMap.js';

export function renderCertProgressSummary(cert) {
  const el = document.getElementById('progress-summary');
  if (el) renderProgressMap(el, cert);
}
