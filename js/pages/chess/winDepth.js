// The fewest plies in which White can force the pawn lessons' goal from pos (White to move), by
// deepening forceQueen up to max plies within a node budget; Infinity when none was found.
import { forceQueen } from './forceQueen.js';

export function winDepth(pos, max, tt, budget) {
  for (let d = 1; d <= max; d += 2) {
    if (forceQueen(pos, d, tt, budget)) return d;
    if (budget.n > budget.max) break;
  }
  return Infinity;
}
