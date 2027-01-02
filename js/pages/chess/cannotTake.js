// The pieces next to the king (black: Black's king) that it may not take because something guards them:
// a guided lesson marks each with a cross.
import { kingSq } from './kingSq.js';
import { attacked } from './attacked.js';

export function cannotTake(b, black) {
  const k = kingSq(b, !black), own = p => (p === p.toLowerCase()) === black;
  return b.map((p, sq) => sq).filter(sq => b[sq] && !own(b[sq]) && b[sq].toLowerCase() !== 'k'
    && Math.abs((sq % 8) - (k % 8)) < 2 && Math.abs((sq >> 3) - (k >> 3)) < 2 && attacked(b, sq, black));
}
