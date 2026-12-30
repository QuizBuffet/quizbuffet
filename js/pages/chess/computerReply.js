// The computer side moves after a short pause (so the player sees their own move land first),
// then the board waits for the player again.
import { t } from '../../i18n/t.js';
import { CHESS } from '../../data/chess.js';
import { computerMove } from './computerMove.js';
import { applyMove } from './applyMove.js';
import { endLesson } from './endLesson.js';
import { renderChess } from './renderChess.js';

export function computerReply(ctx, before = '') {
  const g = ctx.g;
  g.busy = true;
  clearTimeout(ctx.timer);
  ctx.timer = setTimeout(() => {
    if (ctx.g !== g || g.over) return;
    const m = computerMove(g.lesson, g.pos, g.tt);
    const san = applyMove(g, m);
    g.busy = false;
    const said = t(g.player === 'w' ? 'ch.blackPlayed' : 'ch.whitePlayed', { move: san });
    if (g.over) endLesson(ctx);
    g.said = [before, said, g.over ? '' : t('ch.yourTurn')].filter(Boolean).join(' ');
    renderChess(ctx, 'board');
  }, CHESS.DELAY_MS);
}
