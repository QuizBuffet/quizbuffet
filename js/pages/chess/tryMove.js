// "Find the moves", played alone: the book's move (or any checkmate) is played; anything else stays
// on the board's side with a word about it, and from the second wrong try the piece to move is gold.
import { t } from '../../i18n/t.js';
import { moveUci } from './moveUci.js';
import { makeMove } from './makeMove.js';
import { gameState } from './gameState.js';
import { findMove } from './findMove.js';
import { playerMove } from './playerMove.js';
import { renderChess } from './renderChess.js';

export function tryMove(ctx, m) {
  const g = ctx.g, want = g.line[g.uci.length];
  if (moveUci(m) === want || gameState(makeMove(g.pos, m)) === 'mate') { g.tries = 0; g.hint = -1; playerMove(ctx, m); return; }
  g.miss += 1; g.tries += 1;
  g.sel = -1; g.targets = []; g.promo = null;
  if (g.tries > 1) g.hint = findMove(g.pos, want).from;
  g.said = t(g.tries > 1 ? 'ch.wrongHint' : 'ch.wrong');
  renderChess(ctx, 'board');
}
