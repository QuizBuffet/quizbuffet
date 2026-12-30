// Counts the leaf positions depth plies deep (the standard perft test of a move generator).
import { legalMoves } from './legalMoves.js';
import { makeMove } from './makeMove.js';

export function perft(pos, depth) {
  if (depth === 0) return 1;
  const moves = legalMoves(pos);
  if (depth === 1) return moves.length;
  let n = 0;
  for (const m of moves) n += perft(makeMove(pos, m), depth - 1);
  return n;
}
