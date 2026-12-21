// After Check (or a reload with an answer pending): the same page with the right box and a wrong
// pick marked, the verdict and why, and Next (the late edition after the last one). The verdict
// is also said in the status line of the top bar for screen readers.
import { dbfPlayHtml } from './dbfPlayHtml.js';
import { bindDbfSave } from './bindDbfSave.js';
import { saveDaily } from './saveDaily.js';
import { revealVerdict } from './revealVerdict.js';
import { t } from '../../i18n/t.js';

export function renderDailyAnswer(ctx, show) {
  const run = ctx.practice || ctx.run;
  const i = run.res.length - 1;
  const q = ctx.qs[i];
  const root = document.getElementById('dbf');
  const letter = String.fromCharCode(65 + q.answers.findIndex(a => a.id === q.correct));
  root.innerHTML = dbfPlayHtml(ctx, i, `<button type="button" class="dbf-cta" id="next-btn">${t(run.done ? 'daily.toLate' : 'daily.nextQ')}</button>`);
  const note = run.res[i] ? t('daily.right') : t('daily.wrong', { letter });
  document.getElementById('quiz-meta').innerHTML = `${t('daily.progress', { n: i + 1, total: ctx.qs.length })}<span class="dbf-sr"> ${note}</span>`;
  const next = document.getElementById('next-btn');
  next.addEventListener('click', () => {
    run.pending = false;
    saveDaily(ctx);
    show(ctx);
  });
  bindDbfSave(q);
  if (ctx.focusNext) {
    next.focus({ preventScroll: true });
    requestAnimationFrame(() => revealVerdict(root));
  }
  ctx.focusNext = false;
}
