import { transitionStyle } from './transitionStyle.js';
import { emergeHole } from './emergeHole.js';
import { emergeIris } from './emergeIris.js';
import { emergeDrain } from './emergeDrain.js';

const STYLES = { hole: emergeHole, iris: emergeIris, drain: emergeDrain };

// Arriving on the other side, in the chosen style (transitionStyle.js). Started by the page head
// before the app scripts; waits only for the HTML to be parsed (readyState 'interactive' comes
// before deferred and module scripts run). Runs once.
export function emerge() {
  if (document.readyState === 'loading') { document.addEventListener('readystatechange', emerge, { once: true }); return; }
  if (window.__qbEmerged) return;
  window.__qbEmerged = true;
  try { sessionStorage.removeItem('qb_side_flip'); } catch {}
  STYLES[transitionStyle()]();
}
