// The computer's move in the hold lesson (White has king and pawn, the player defends with
// Black): a queen Black cannot take, else the move with the shortest forced win found by a short
// search, else a sensible move: the king walks ahead of its pawn, the pawn stays safe.
import { legalMoves } from './legalMoves.js';
import { makeMove } from './makeMove.js';
import { queenSafe } from './queenSafe.js';
import { blackHolds } from './blackHolds.js';

const DEPTH = 21, NODES = 40000;
const dist = (a, b) => Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 3) - (b >> 3)));

// lower is better for White: the king two squares ahead of the pawn, the pawn further up
function shape(b) {
  const p = b.indexOf('P'), k = b.indexOf('K');
  if (p < 0) return 100;
  return dist(k, Math.min(63, p + 16)) * 2 - (p >> 3);
}

export function attackPawn(pos, tt) {
  const moves = legalMoves(pos).map(m => ({ m, next: makeMove(pos, m) }));
  for (const { m, next } of moves) if (queenSafe(m, next)) return m;
  const budget = { n: 0, max: NODES };
  for (let d = 2; d <= DEPTH - 1 && budget.n <= budget.max; d += 2) {
    const win = moves.find(({ next }) => !blackHolds(next, d, tt, budget));
    if (win && budget.n <= budget.max) return win.m;
  }
  let best = null, bestScore = Infinity;
  for (const { m, next } of moves) {
    // a pawn Black can take next move costs everything
    const lost = legalMoves(next).some(r => !makeMove(next, r).b.includes('P'));
    const score = (lost ? 1000 : 0) + shape(next.b);
    if (score < bestScore) { bestScore = score; best = m; }
  }
  return best;
}
