// For the lone defending king: how many moves it has and how central it stands (0 on the edge to
// 3 in the middle), the two things a king in a mating net wants most.
import { legalMoves } from './legalMoves.js';

export function kingRoom(pos) {
  const k = pos.b.indexOf(pos.turn === 'w' ? 'K' : 'k');
  const f = k & 7, r = k >> 3;
  const centre = 3.5 - Math.max(Math.abs(f - 3.5), Math.abs(r - 3.5));
  return { n: legalMoves(pos).length, centre };
}
