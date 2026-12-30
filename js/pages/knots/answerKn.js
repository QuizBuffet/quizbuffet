// A tap on a choice is the answer. In a lesson check it also finishes the lesson (stored, and
// knots_end with kind lesson); in a quiz it counts toward the score.
import { trackEvent } from '../../analytics/trackEvent.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { saveKn } from './saveKn.js';
import { renderKn } from './renderKn.js';

export function answerKn(ctx, i) {
  const q = ctx.view === 'check' ? ctx.lesson.q : ctx.view === 'quiz' ? ctx.quiz.qs[ctx.quiz.i] : null;
  if (!q || q.got !== null || !q.choices[i]) return;
  q.got = q.choices[i];
  if (ctx.view === 'check') {
    ctx.store.done = { ...ctx.store.done, [ctx.lesson.id]: flashDay() };
    saveKn(ctx.store);
    trackEvent('knots_end', { kind: 'lesson', knot: ctx.lesson.id, right: q.got === q.right ? 1 : 0, total: 1 });
  }
  renderKn(ctx);
}
