// Opens lesson li in full screen with a fresh board and sends chess_start. In the hold lesson the
// player is Black, so the computer (White) moves first.
import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { newGame } from './newGame.js';
import { computerReply } from './computerReply.js';
import { renderChess } from './renderChess.js';

export function startLesson(ctx, li) {
  clearTimeout(ctx.timer);
  ctx.g = newGame(li);
  ctx.view = 'play';
  trackEvent('chess_start', { lesson: ctx.g.lesson.id });
  ctx.g.said = ctx.g.player === ctx.g.pos.turn ? t('ch.yourMove') : t('ch.thinking');
  renderChess(ctx, 'top');
  if (ctx.g.player !== ctx.g.pos.turn) computerReply(ctx);
}
