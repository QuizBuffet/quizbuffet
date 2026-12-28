import { withBase } from './withBase.js';
import { lightenBehind } from './lightenBehind.js';
import { piecesToward } from './piecesToward.js';
import { blackHoleEl } from './blackHoleEl.js';

// The black hole style of arriving: the screen starts dark (the head script hid the body, html.side-bh-in),
// the black hole sits still in the middle, and the page is built out of it one section at a time,
// each flying from the hole into its place; then the hole fades away. shown: the hole emerge.js
// already put up while the page settled. The reverse of swallow.js.
const OPEN_MS = 300;
const PIECE_MS = 560;
const CLOSE_MS = 320;
const SPAN_MS = 900;

export function emergeHole(shown) {
  const html = document.documentElement;
  const pieces = piecesToward(innerWidth / 2, innerHeight / 2);
  const hole = shown || blackHoleEl();
  if (!shown) html.appendChild(hole);
  const run = (el, frames, opts) => { const a = el.animate(frames, opts); a.id = 'bh'; return a; };
  if (!shown) run(hole, [{ opacity: 0 }, { opacity: 1 }], { duration: OPEN_MS, fill: 'forwards' });
  const step = pieces.length > 1 ? Math.min(110, SPAN_MS / (pieces.length - 1)) : 0;
  pieces.forEach((p, i) => run(p.el, withBase([
    { transform: `translate(${p.dx}px, ${p.dy}px) scale(0)`, opacity: 0 },
    { transform: `translate(${p.dx * 0.4}px, ${p.dy * 0.4}px) scale(0.6)`, opacity: 1, offset: 0.45 },
    { transform: 'none', opacity: 1 },
  ], p.base), { duration: PIECE_MS, delay: (shown ? 0 : OPEN_MS * 0.8) + i * step, fill: 'backwards', easing: 'cubic-bezier(0.2, 0.7, 0.3, 1.05)' }));
  const built = (shown ? 0 : OPEN_MS * 0.8) + Math.max(0, pieces.length - 1) * step + PIECE_MS;
  lightenBehind(pieces, built);
  html.classList.remove('side-bh-in');
  run(hole, [{ opacity: 1 }, { opacity: 0 }], { duration: CLOSE_MS, delay: built - 150, fill: 'forwards' })
    .finished.then(() => hole.remove(), () => hole.remove());
}
