// Whether the side to move (or the given side) has its king attacked.
import { attacked } from './attacked.js';
import { kingSq } from './kingSq.js';

export function inCheck(pos, white = pos.turn === 'w') {
  const k = kingSq(pos.b, white);
  return k >= 0 && attacked(pos.b, k, !white);
}
