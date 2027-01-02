// The end of a "find the moves" lesson: every book move found (or checkmate given another way),
// with the number of wrong tries. null while moves are left.
import { gameState } from './gameState.js';

export function findVerdict(g) {
  if (g.uci.length < g.line.length && gameState(g.pos) !== 'mate') return null;
  return { solved: true, why: g.miss ? 'findMiss' : 'find' };
}
