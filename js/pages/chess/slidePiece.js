// The piece just moved slides from its old square to its new one (150 ms, not with reduced
// motion). Runs right after the board was redrawn, once per move.
import { reducedMotion } from '../../utils/reducedMotion.js';

export function slidePiece(root, last) {
  const at = sq => root.querySelector(`.ch-sq[data-sq="${sq}"]`);
  const to = at(last.to), pc = to?.querySelector('.ch-pc');
  if (!pc || !pc.animate || reducedMotion()) return;
  const a = at(last.from).getBoundingClientRect(), b = to.getBoundingClientRect();
  to.style.zIndex = 2;
  pc.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }], { duration: 150, easing: 'ease-out' })
    .onfinish = () => { to.style.zIndex = ''; };
}
