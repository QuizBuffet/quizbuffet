// Opens a lesson at its first step and sends knots_start.
import { trackEvent } from '../../analytics/trackEvent.js';
import { stopPlay } from './stopPlay.js';
import { renderKn } from './renderKn.js';

export function startLesson(ctx, id) {
  stopPlay(ctx);
  ctx.lesson = { id, step: 0, q: null };
  ctx.view = 'lesson';
  trackEvent('knots_start', { kind: 'lesson', knot: id });
  renderKn(ctx);
}
