// The Black half of forceQueen: whether Black, to move, can hold White off for depth plies
// (a queen of its own first, stalemate, taking White's last pawn, or a move White cannot beat).
import { legalMoves } from './legalMoves.js';
import { makeMove } from './makeMove.js';
import { inCheck } from './inCheck.js';
import { forceQueen } from './forceQueen.js';

export function blackHolds(pos, depth, tt = new Map(), budget = { n: 0, max: Infinity }) {
  const moves = legalMoves(pos);
  if (!moves.length) return !inCheck(pos);
  for (const m of moves) {
    if (m.promo) return true;
    const next = makeMove(pos, m);
    if (!next.b.includes('P')) return true;
    if (!forceQueen(next, depth - 1, tt, budget)) return true;
  }
  return false;
}

