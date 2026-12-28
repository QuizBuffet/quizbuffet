import { stripStyles } from './stripStyles.js';
import { piecesToward } from './piecesToward.js';
import { darkEl } from './darkEl.js';

// The drain style of leaving: plain HTML first, then each section is stretched thin and sucked
// into the link that was pressed, like water down a drain, nearest first; then the screen fades
// to black. Its arrival (emergeDrain.js) pours the next page out of the same spot.
const BARE_MS = 450;
const PIECE_MS = 750;
const SPAN_MS = 1200;
const DARK_MS = 300;

export function swallowDrain(link) {
  stripStyles();
  const dark = darkEl();
  document.documentElement.appendChild(dark);
  const run = (el, frames, opts) => { const a = el.animate(frames, { fill: 'forwards', ...opts }); a.id = 'bh'; return a; };
  return new Promise(done => setTimeout(() => {
    const r = link.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    try { sessionStorage.setItem('qb_side_drain', JSON.stringify([x / innerWidth, y / innerHeight])); } catch {}
    const pieces = piecesToward(x, y).filter(p => p.el !== link && !p.el.contains(link));
    const step = pieces.length > 1 ? Math.min(140, SPAN_MS / (pieces.length - 1)) : 0;
    pieces.forEach((p, i) => run(p.el, [
      { transform: 'none', opacity: 1 },
      { transform: `translate(${p.dx * 0.45}px, ${p.dy * 0.45}px) scale(0.55, 1.25) skewX(${p.dx > 0 ? 12 : -12}deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${p.dx}px, ${p.dy}px) scale(0.02, 0.3) skewX(${p.dx > 0 ? 30 : -30}deg)`, opacity: 0 },
    ], { duration: PIECE_MS, delay: i * step, easing: 'cubic-bezier(0.55, 0, 0.85, 0.5)' }));
    const eaten = Math.max(0, pieces.length - 1) * step + PIECE_MS;
    run(dark, [{ opacity: 0 }, { opacity: 1 }], { duration: DARK_MS, delay: eaten - 100 });
    setTimeout(done, eaten - 100 + DARK_MS);
  }, BARE_MS));
}
