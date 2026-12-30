// The computer's reply in a queen lesson (Black defends): makes a queen or takes White's last
// pawn when it can; otherwise picks the move after which White's forced win is longest (by a
// short search, up to CH_DEPTH plies within a node budget), ties broken by pawnRace.
import { legalMoves } from './legalMoves.js';
import { makeMove } from './makeMove.js';
import { winDepth } from './winDepth.js';
import { pawnRace } from './pawnRace.js';

const DEPTH = 13, NODES = 40000;

export function defendPawns(pos, tt) {
  let best = null, bestScore = -Infinity;
  for (const m of legalMoves(pos)) {
    if (m.promo) return m;
    const next = makeMove(pos, m);
    if (!next.b.includes('P')) return m;
    const d = winDepth(next, DEPTH, tt, { n: 0, max: NODES });
    const score = (d === Infinity ? 1000 : d * 10) + pawnRace(next.b);
    if (score > bestScore) { bestScore = score; best = m; }
  }
  return best;
}
