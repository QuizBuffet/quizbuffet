// Whether White, to move, can force the pawn lessons' goal (queenSafe) within depth plies against
// any defence. An AND-OR search with a table: tt maps a position key to { t, f }, the smallest
// depth already proven a win and the largest proven not to be. Black wins the race when it makes
// a queen of its own first; stalemate and losing every White pawn end it too. budget.n counts
// nodes; past budget.max the search gives up and reports false (so callers stay quick).
import { legalMoves } from './legalMoves.js';
import { makeMove } from './makeMove.js';
import { posKey } from './posKey.js';
import { queenSafe } from './queenSafe.js';
import { blackHolds } from './blackHolds.js';

export function forceQueen(pos, depth, tt = new Map(), budget = { n: 0, max: Infinity }) {
  if (depth < 1 || budget.n > budget.max) return false;
  budget.n += 1;
  const key = posKey(pos);
  const e = tt.get(key);
  if (e && e.t <= depth) return true;
  if (e && e.f >= depth) return false;
  const moves = legalMoves(pos);
  // pawn moves first: they reach the goal soonest
  moves.sort((a, b) => (pos.b[b.from] === 'P') - (pos.b[a.from] === 'P'));
  let win = false;
  for (const m of moves) {
    const next = makeMove(pos, m);
    if (queenSafe(m, next)) { win = true; break; }
    if (depth >= 3 && !blackHolds(next, depth - 1, tt, budget)) { win = true; break; }
  }
  if (budget.n > budget.max && !win) return false;
  const rec = tt.get(key) || { t: Infinity, f: -1 };
  if (win) rec.t = Math.min(rec.t, depth); else rec.f = Math.max(rec.f, depth);
  tt.set(key, rec);
  return win;
}
