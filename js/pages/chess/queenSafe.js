// The pawn lessons' goal, tested right after a White move: the move made a White queen (by
// promotion) that Black cannot take at once, or it checkmated Black.
import { legalMoves } from './legalMoves.js';
import { inCheck } from './inCheck.js';

export function queenSafe(m, next) {
  const replies = legalMoves(next);
  if (!replies.length) return inCheck(next);
  return m.promo === 'q' && !replies.some(r => r.to === m.to);
}
