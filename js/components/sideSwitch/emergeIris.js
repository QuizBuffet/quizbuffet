import { withBase } from './withBase.js';
import { lightenBehind } from './lightenBehind.js';
import { piecesToward } from './piecesToward.js';
import { irisEl } from './irisEl.js';

// The iris style of arriving: the view opens from a point in the middle of the screen while the
// sections slide out from the middle into their places, nearest first. The reverse of swallowIris.js.
const OPEN_MS = 1100;
const PIECE_MS = 650;

export function emergeIris() {
  const html = document.documentElement;
  const pieces = piecesToward(innerWidth / 2, innerHeight / 2);
  const iris = irisEl();
  iris.style.transform = 'scale(0)';
  html.appendChild(iris);
  const run = (el, frames, opts) => { const a = el.animate(frames, opts); a.id = 'bh'; return a; };
  const step = pieces.length > 1 ? (OPEN_MS - PIECE_MS) / (pieces.length - 1) : 0;
  pieces.forEach((p, i) => run(p.el, withBase([
    { transform: `translate(${p.dx}px, ${p.dy}px) scale(0)`, opacity: 0 },
    { transform: 'none', opacity: 1 },
  ], p.base), { duration: PIECE_MS, delay: i * step, fill: 'backwards', easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' }));
  lightenBehind(pieces, OPEN_MS);
  html.classList.remove('side-bh-in');
  run(iris, [{ transform: 'scale(0)' }, { transform: 'scale(0.8)' }], { duration: OPEN_MS, fill: 'forwards', easing: 'cubic-bezier(0.3, 0.5, 0.5, 1)' })
    .finished.then(() => iris.remove(), () => iris.remove());
}
