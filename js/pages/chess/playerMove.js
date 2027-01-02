// The player's move, confirmed by tapping its target square (and the piece, for a promotion):
// it is played, and the lesson ends or the computer answers.
import { t } from '../../i18n/t.js';
import { applyMove } from './applyMove.js';
import { endGuide } from './endGuide.js';
import { endLesson } from './endLesson.js';
import { computerReply } from './computerReply.js';
import { renderChess } from './renderChess.js';

export function playerMove(ctx, m) {
  const g = ctx.g;
  const said = t('ch.youPlayed', { move: applyMove(g, m) });
  g.said = said;
  if (g.guide && g.uci.length >= g.guide.line.length) { endGuide(ctx); renderChess(ctx, 'board'); return; }
  if (g.over) { endLesson(ctx); renderChess(ctx, 'board'); return; }
  g.busy = true;
  g.said = `${said} ${t('ch.thinking')}`;
  renderChess(ctx, 'board');
  computerReply(ctx, said);
}
