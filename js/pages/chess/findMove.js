// The legal move written in coordinates ('e2e4', 'g7g8q'), or null when it is not legal here.
import { legalMoves } from './legalMoves.js';
import { sqName } from './sqName.js';

export function findMove(pos, uci) {
  return legalMoves(pos).find(m => sqName(m.from) + sqName(m.to) + m.promo === uci) || null;
}
