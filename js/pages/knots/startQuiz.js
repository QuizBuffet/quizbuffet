// A new quiz (see makeQuiz) and knots_start.
import { trackEvent } from '../../analytics/trackEvent.js';
import { makeQuiz } from './makeQuiz.js';
import { stopPlay } from './stopPlay.js';
import { renderKn } from './renderKn.js';

export function startQuiz(ctx) {
  stopPlay(ctx);
  ctx.quiz = makeQuiz();
  ctx.view = 'quiz';
  trackEvent('knots_start', { kind: 'quiz' });
  renderKn(ctx);
}
