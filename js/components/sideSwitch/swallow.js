import { pickPieces } from './pickPieces.js';
import { blackHoleEl } from './blackHoleEl.js';
import { spiralFrames } from './spiralFrames.js';

// Leaving for the other side: every stylesheet switches off (the page turns into plain HTML),
// the black hole appears still in the middle of the screen, then the sections spiral into it one
// at a time, nearest first, and the screen fades to black. Resolves when it is black. Callers skip
// it under reduced motion. Everything it adds is styled inline; unswallow.js undoes it all.
const BARE_MS = 450;
const OPEN_MS = 350;
const PIECE_MS = 900;
const SPAN_MS = 1300;
const DARK_MS = 350;

export function swallow() {
  const html = document.documentElement;
  html.classList.add('side-bh-out');
  for (const sheet of document.styleSheets) sheet.disabled = true;
  html.style.overflow = 'hidden';
  document.body.style.pointerEvents = 'none';
  const dark = document.createElement('div');
  dark.className = 'bh-dark';
  dark.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:#04050a;opacity:0;pointer-events:none;';
  const hole = blackHoleEl();
  html.append(dark, hole);
  const run = (el, frames, opts) => { const a = el.animate(frames, { fill: 'forwards', ...opts }); a.id = 'bh'; return a; };
  return new Promise(done => setTimeout(() => {
    const cx = innerWidth / 2, cy = innerHeight / 2;
    const pieces = pickPieces().map(el => {
      const r = el.getBoundingClientRect();
      const dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2);
      return { el, dx, dy, d: Math.hypot(dx, dy) };
    }).sort((a, b) => a.d - b.d);
    run(hole, [{ opacity: 0, transform: 'translate(-50%, -50%) scale(0.85)' }, { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' }], { duration: OPEN_MS, easing: 'ease-out' });
    const step = pieces.length > 1 ? Math.min(160, SPAN_MS / (pieces.length - 1)) : 0;
    pieces.forEach((p, i) => run(p.el, spiralFrames(p.dx, p.dy, 1), { duration: PIECE_MS, delay: OPEN_MS * 0.6 + i * step, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' }));
    const eaten = OPEN_MS * 0.6 + Math.max(0, pieces.length - 1) * step + PIECE_MS;
    run(dark, [{ opacity: 0 }, { opacity: 1 }], { duration: DARK_MS, delay: eaten - 200 });
    setTimeout(done, eaten - 200 + DARK_MS);
  }, BARE_MS));
}
