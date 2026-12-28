import { withBase } from './withBase.js';
import { lockPage } from './lockPage.js';
import { darkenBehind } from './darkenBehind.js';
import { piecesToward } from './piecesToward.js';
import { irisEl } from './irisEl.js';

// The iris style of leaving: a dark circle closes in from the edges to the
// middle of the screen, and the sections slide in toward the middle and shrink, one at a time,
// as it closes. Resolves when the view is closed to black.
const BARE_MS = 0;
const CLOSE_MS = 1500;
const PIECE_MS = 800;

export function swallowIris() {
  lockPage();
  const iris = irisEl();
  document.documentElement.appendChild(iris);
  const run = (el, frames, opts) => { const a = el.animate(frames, { fill: 'forwards', ...opts }); a.id = 'bh'; return a; };
  return new Promise(done => setTimeout(() => {
    const pieces = piecesToward(innerWidth / 2, innerHeight / 2);
    const step = pieces.length > 1 ? (CLOSE_MS - PIECE_MS) / (pieces.length - 1) : 0;
    pieces.slice().reverse().forEach((p, i) => run(p.el, withBase([
      { transform: 'none', opacity: 1 },
      { transform: `translate(${p.dx}px, ${p.dy}px) scale(0)`, opacity: 0 },
    ], p.base), { duration: PIECE_MS, delay: i * step, easing: 'cubic-bezier(0.6, 0, 0.9, 0.5)' }));
    run(iris, [{ transform: 'scale(0.8)' }, { transform: 'scale(0)' }], { duration: CLOSE_MS, easing: 'cubic-bezier(0.4, 0, 0.7, 0.6)' });
    darkenBehind(pieces, CLOSE_MS);
    setTimeout(done, CLOSE_MS + 120);
  }, BARE_MS));
}
