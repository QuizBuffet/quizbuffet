import { pickPieces } from './pickPieces.js';
import { blackHoleEl } from './blackHoleEl.js';

// Arriving on the other side: the screen starts dark (the head script hid the body, html.side-bh-in),
// the black hole sits still in the middle, and the page is built out of it one section at a time,
// each flying from the hole into its place; then the hole fades away. The reverse of swallow.js.
const OPEN_MS = 300;
const PIECE_MS = 560;
const CLOSE_MS = 320;
const SPAN_MS = 900;

export function emerge() {
  const html = document.documentElement;
  const cx = innerWidth / 2, cy = innerHeight / 2;
  const pieces = pickPieces().map(el => {
    const r = el.getBoundingClientRect();
    const dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2);
    return { el, dx, dy, d: Math.hypot(dx, dy) };
  }).sort((a, b) => a.d - b.d);
  const hole = blackHoleEl();
  html.appendChild(hole);
  const run = (el, frames, opts) => { const a = el.animate(frames, opts); a.id = 'bh'; return a; };
  run(hole, [{ opacity: 0 }, { opacity: 1 }], { duration: OPEN_MS, fill: 'forwards' });
  const step = pieces.length > 1 ? Math.min(110, SPAN_MS / (pieces.length - 1)) : 0;
  pieces.forEach((p, i) => run(p.el, [
    { transform: `translate(${p.dx}px, ${p.dy}px) scale(0)`, opacity: 0 },
    { transform: `translate(${p.dx * 0.4}px, ${p.dy * 0.4}px) scale(0.6)`, opacity: 1, offset: 0.45 },
    { transform: 'none', opacity: 1 },
  ], { duration: PIECE_MS, delay: OPEN_MS * 0.8 + i * step, fill: 'backwards', easing: 'cubic-bezier(0.2, 0.7, 0.3, 1.05)' }));
  html.classList.remove('side-bh-in');
  const built = OPEN_MS * 0.8 + Math.max(0, pieces.length - 1) * step + PIECE_MS;
  run(hole, [{ opacity: 1 }, { opacity: 0 }], { duration: CLOSE_MS, delay: built - 150, fill: 'forwards' })
    .finished.then(() => hole.remove(), () => hole.remove());
}
