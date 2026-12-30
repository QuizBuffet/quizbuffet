// The end of a quiz: the score, the best kept on this device, knots_end, the result view.
import { trackEvent } from '../../analytics/trackEvent.js';
import { saveKn } from './saveKn.js';
import { renderKn } from './renderKn.js';

export function finishQuiz(ctx) {
  const qs = ctx.quiz.qs, store = ctx.store;
  const right = qs.filter(q => q.got === q.right).length;
  const newBest = !store.plays || right > store.best;
  store.best = Math.max(store.best || 0, right);
  store.plays = (store.plays || 0) + 1;
  saveKn(store);
  trackEvent('knots_end', { kind: 'quiz', right, total: qs.length });
  ctx.result = { right, total: qs.length, best: store.best, newBest };
  ctx.quiz = null;
  ctx.view = 'result';
  renderKn(ctx);
}
