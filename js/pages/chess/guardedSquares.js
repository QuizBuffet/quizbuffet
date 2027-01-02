// The squares next to the king of the side to move that it cannot step on because the other side
// guards them, its guarded pieces included (each shown with a cross).
import { kingSq } from './kingSq.js';
import { attacked } from './attacked.js';

export function guardedSquares(pos) {
  const white = pos.turn === 'w', k = kingSq(pos.b, white), b = [...pos.b], out = [];
  b[k] = '';
  for (let sq = 0; sq < 64; sq++) {
    const near = sq !== k && Math.abs((sq % 8) - (k % 8)) < 2 && Math.abs((sq >> 3) - (k >> 3)) < 2;
    if (near && attacked(b, sq, !white)) out.push(sq);
  }
  return out;
}
