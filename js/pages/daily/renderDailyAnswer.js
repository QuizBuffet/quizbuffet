// After an answer: the question with the right and chosen answers marked and the full
// explanation, then Next (the result screen after the last one).
import { showPendingExplanation } from '../quiz/showPendingExplanation.js';
import { dailyStatusHtml } from './dailyStatusHtml.js';
import { saveDaily } from './saveDaily.js';
import { stopCountdown } from './stopCountdown.js';
import { dailyFrame } from './dailyFrame.js';
import { t } from '../../i18n/t.js';

export function renderDailyAnswer(ctx, show) {
  const run = ctx.practice || ctx.run;
  const i = run.res.length - 1;
  const q = ctx.qs[i];
  stopCountdown();
  showPendingExplanation(q, run.chosen[i], () => {
    run.pending = false;
    saveDaily(ctx);
    show(ctx);
  });
  const note = run.res[i] ? t('daily.right') : t('daily.wrong', { letter: q.correct.toUpperCase() });
  document.getElementById('quiz-meta').innerHTML = dailyStatusHtml(ctx, i + 1, note);
  dailyFrame(ctx, true);
}
