import { withBase } from './withBase.js';
import { lockPage } from './lockPage.js';
import { darkenBehind } from './darkenBehind.js';
import { piecesToward } from './piecesToward.js';
import { blackHoleEl } from './blackHoleEl.js';
import { darkEl } from './darkEl.js';
import { spiralFrames } from './spiralFrames.js';

// The black hole style of leaving: the black hole appears still in the middle
// of the screen and the sections spiral into it one at a time, nearest first, and the screen fades
// to black. Resolves when it is black. Everything it adds is styled inline; unswallow.js undoes it.
const BARE_MS = 0;
const OPEN_MS = 350;
const PIECE_MS = 900;
const SPAN_MS = 1300;
const DARK_MS = 350;

export function swallow() {
  lockPage();
  const dark = darkEl();
  const hole = blackHoleEl();
  document.documentElement.append(dark, hole);
  const run = (el, frames, opts) => { const a = el.animate(frames, { fill: 'forwards', ...opts }); a.id = 'bh'; return a; };
  return new Promise(done => setTimeout(() => {
    const pieces = piecesToward(innerWidth / 2, innerHeight / 2);
    run(hole, [{ opacity: 0, transform: 'translate(-50%, -50%) scale(0.85)' }, { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' }], { duration: OPEN_MS, easing: 'ease-out' });
    const step = pieces.length > 1 ? Math.min(160, SPAN_MS / (pieces.length - 1)) : 0;
    pieces.forEach((p, i) => run(p.el, withBase(spiralFrames(p.dx, p.dy, 1), p.base), { duration: PIECE_MS, delay: OPEN_MS * 0.6 + i * step, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' }));
    const eaten = OPEN_MS * 0.6 + Math.max(0, pieces.length - 1) * step + PIECE_MS;
    darkenBehind(pieces, eaten);
    run(dark, [{ opacity: 0 }, { opacity: 1 }], { duration: DARK_MS, delay: eaten - 200 });
    setTimeout(done, eaten - 200 + DARK_MS);
  }, BARE_MS));
}
