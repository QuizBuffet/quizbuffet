// A tap (or Enter) on a square: picks one of the player's pieces, moves the picked piece there
// when it is a legal target, or drops the pick. A pawn reaching the last rank asks which piece.
import { legalMoves } from './legalMoves.js';
import { guideStep } from './guideStep.js';
import { playerMove } from './playerMove.js';
import { tryMove } from './tryMove.js';
import { renderChess } from './renderChess.js';

export function tapSquare(ctx, sq) {
  const g = ctx.g;
  if (!g || g.over || g.busy || g.promo || g.pos.turn !== g.player) return;
  if (g.guide && g.guide.at !== 'go') return;
  g.focus = sq;
  if (g.guide) {
    // guided: only the gold piece, then the gold square
    const { move } = guideStep(g);
    if (g.sel === move.from && sq === move.to) { playerMove(ctx, move); return; }
    const picked = sq === move.from && g.sel !== sq;
    g.guide.nudge = sq !== move.from && g.sel !== move.from;
    if (picked) { g.sel = sq; g.targets = [move.to]; }
    renderChess(ctx, 'board');
    return;
  }
  const moves = legalMoves(g.pos);
  if (g.sel >= 0 && g.targets.includes(sq)) {
    const options = moves.filter(m => m.from === g.sel && m.to === sq);
    if (options.length > 1) { g.promo = { from: g.sel, to: sq }; renderChess(ctx, 'promo'); return; }
    (g.line ? tryMove : playerMove)(ctx, options[0]);
    return;
  }
  const mine = moves.filter(m => m.from === sq);
  if (mine.length && sq !== g.sel) { g.sel = sq; g.targets = [...new Set(mine.map(m => m.to))]; }
  else { g.sel = -1; g.targets = []; }
  renderChess(ctx, 'board');
}
