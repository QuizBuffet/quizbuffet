// After an answer (links that show answers as you go): right and chosen answers marked, the
// explanation, then Next (the result after the last question).
import { showPendingExplanation } from '../quiz/showPendingExplanation.js';
import { saveClassRun } from './saveClassRun.js';
import { classStatus } from './classStatus.js';
import { t } from '../../i18n/t.js';

export function renderClassAnswer(ctx) {
  const run = ctx.run;
  const i = run.res.length - 1;
  const q = ctx.qs[i];
  showPendingExplanation(q, run.chosen[i], () => {
    run.pending = false;
    saveClassRun(ctx.id, run);
    ctx.show();
  });
  classStatus(ctx, i + 1, run.res[i] ? t('daily.right') : t('daily.wrong', { letter: q.correct.toUpperCase() }));
}
