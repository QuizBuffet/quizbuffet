import { withBase } from './withBase.js';
import { lightenBehind } from './lightenBehind.js';
import { piecesToward } from './piecesToward.js';

// The drain style of arriving: the sections pour back out of the spot where the link was pressed
// (kept by swallowDrain.js as a share of the screen), stretched at first, then settling into
// place, nearest first. The reverse of swallowDrain.js.
const PIECE_MS = 650;
const SPAN_MS = 900;

export function emergeDrain() {
  const html = document.documentElement;
  let at = [0.5, 0.06];
  try { at = JSON.parse(sessionStorage.getItem('qb_side_drain')) || at; sessionStorage.removeItem('qb_side_drain'); } catch {}
  const pieces = piecesToward(at[0] * innerWidth, at[1] * innerHeight);
  const run = (el, frames, opts) => { const a = el.animate(frames, opts); a.id = 'bh'; return a; };
  const step = pieces.length > 1 ? Math.min(100, SPAN_MS / (pieces.length - 1)) : 0;
  pieces.forEach((p, i) => run(p.el, withBase([
    { transform: `translate(${p.dx}px, ${p.dy}px) scale(0.02, 0.3)`, opacity: 0 },
    { transform: `translate(${p.dx * 0.45}px, ${p.dy * 0.45}px) scale(0.55, 1.25)`, opacity: 1, offset: 0.5 },
    { transform: 'none', opacity: 1 },
  ], p.base), { duration: PIECE_MS, delay: i * step, fill: 'backwards', easing: 'cubic-bezier(0.2, 0.7, 0.3, 1.05)' }));
  lightenBehind(pieces, Math.max(0, pieces.length - 1) * step + PIECE_MS);
  html.classList.remove('side-bh-in');
}
