import { transitionStyle } from './transitionStyle.js';
import { emergeHole } from './emergeHole.js';
import { emergeIris } from './emergeIris.js';
import { emergeDrain } from './emergeDrain.js';
import { pageSettled } from './pageSettled.js';
import { showHole } from './showHole.js';

const STYLES = { hole: emergeHole, iris: emergeIris, drain: emergeDrain };

// Arriving on the other side, in the chosen style (transitionStyle.js). Started by the page head
// before the app scripts once the HTML is parsed (readyState 'interactive'). The black hole shows
// at once; the sections are measured and built out only when the page has settled
// (pageSettled.js), so nothing jumps while they fly. Runs once.
export function emerge() {
  if (document.readyState === 'loading') { document.addEventListener('readystatechange', emerge, { once: true }); return; }
  if (window.__qbEmerged) return;
  window.__qbEmerged = true;
  try { sessionStorage.removeItem('qb_side_flip'); } catch {}
  const style = transitionStyle();
  const hole = style === 'hole' ? showHole(300) : null;
  pageSettled().then(() => STYLES[style](hole));
}
