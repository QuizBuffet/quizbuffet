// A miss that a heart took: the question with the right and chosen answers marked and the full
// explanation (learn from it), then Next continues the run. Survives a reload via run.pending.
import { showPendingExplanation } from '../showPendingExplanation.js';
import { saveRun } from './saveRun.js';
import { sdStatusHtml } from './sdStatusHtml.js';
import { t } from '../../../i18n/t.js';

export function renderSdMiss(ctx) {
  const { run } = ctx;
  const q = ctx.byKey[run.pending.k];
  const chosen = run.pending.chosen;
  const note = `${chosen ? '' : `${t('sd.timeUp')} `}${t('sd.heartSaved')}`;
  document.getElementById('question-timer').textContent = '';
  if (!q) { run.pending = null; saveRun(run); ctx.next(); return; }
  showPendingExplanation(q, chosen, () => {
    run.pending = null;
    saveRun(run);
    ctx.next();
  });
  document.getElementById('quiz-meta').innerHTML = sdStatusHtml(ctx, note);
}
