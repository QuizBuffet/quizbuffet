// The computer's reply in a mate lesson (Black has a lone king): a short search, Black's move,
// every White answer, then Black's room. Black takes a piece left unguarded, never walks into a
// mate in one, welcomes a stalemate, and otherwise keeps its king central with the most squares.
import { legalMoves } from './legalMoves.js';
import { makeMove } from './makeMove.js';
import { inCheck } from './inCheck.js';
import { hasMatingForce } from './hasMatingForce.js';
import { kingRoom } from './kingRoom.js';

function leaf(pos) {
  if (!hasMatingForce(pos.b, true)) return 1000;
  const room = kingRoom(pos);
  if (!room.n) return inCheck(pos) ? -1000 : 1000;
  return room.n * 2 + room.centre * 3;
}

export function defendMate(pos) {
  let best = null, bestScore = -Infinity;
  for (const m of legalMoves(pos)) {
    const next = makeMove(pos, m);
    let score;
    if (!hasMatingForce(next.b, true)) score = 1000;
    else {
      score = Infinity;
      for (const w of legalMoves(next)) score = Math.min(score, leaf(makeMove(next, w)));
      if (score === Infinity) score = 1000;
    }
    if (score > bestScore) { bestScore = score; best = m; }
  }
  return best;
}
