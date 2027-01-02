// Where a guided lesson stands: which player move (from 0) the words are about, and, when it is the
// player's turn, the move to make ({ from, to } through findMove). During the computer's short
// pause the words stay on the move just made.
import { findMove } from './findMove.js';

export function guideStep(g) {
  const len = g.uci.length;
  const n = Math.max(0, Math.floor((g.player === 'w' ? len : len - 1) / 2));
  const mine = g.guide.at === 'go' && !g.busy && g.pos.turn === g.player;
  return { n, move: mine ? findMove(g.pos, g.guide.line[len]) : null };
}
