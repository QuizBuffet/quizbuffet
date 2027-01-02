// The computer side moves after a short pause (so the player sees their own move land first),
// then the board waits for the player again. A guided lesson plays the book's answer.
import { t } from '../../i18n/t.js';
import { CHESS } from '../../data/chess.js';
import { computerMove } from './computerMove.js';
import { findMove } from './findMove.js';
import { endGuide } from './endGuide.js';
import { applyMove } from './applyMove.js';
import { endLesson } from './endLesson.js';
import { cannotTake } from './cannotTake.js';
import { renderChess } from './renderChess.js';

export function computerReply(ctx, before = '') {
  const g = ctx.g;
  g.busy = true;
  // a guarded piece right next to the king gets a cross (playHtml.js), and time to read why
  const crossed = g.guide && g.last && cannotTake(g.pos.b, g.player === 'w').includes(g.last.to);
  clearTimeout(ctx.timer);
  ctx.timer = setTimeout(() => {
    if (ctx.g !== g || g.over) return;
    const line = g.guide?.line || g.line;
    const m = line ? findMove(g.pos, line[g.uci.length]) : computerMove(g.lesson, g.pos, g.tt);
    const san = applyMove(g, m);
    g.busy = false;
    const said = t(g.player === 'w' ? 'ch.blackPlayed' : 'ch.whitePlayed', { move: san });
    if (g.guide && g.uci.length >= g.guide.line.length) endGuide(ctx);
    if (g.over) endLesson(ctx);
    g.said = [before, said, g.over ? '' : t('ch.yourTurn')].filter(Boolean).join(' ');
    renderChess(ctx, 'board');
  }, !g.guide ? CHESS.DELAY_MS : crossed ? CHESS.CROSS_MS : CHESS.GUIDE_MS);
}
