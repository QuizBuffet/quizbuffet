// One daily question, pick then check: a tap (or 1 to 4, A to D) picks a box and only Check
// answer (or Enter) stores it, so a pick costs nothing until it is checked and a reload before
// Check shows the same question with no pick. Once checked the answer is stored at once (right
// or missed, and the choice), so a reload shows the same explanation and can never reroll the
// question. A counted miss goes to the review pile like a Sudden Death miss
// (storage/addToReview.js); practice runs add nothing.
import { addToReview } from '../../storage/addToReview.js';
import { playCorrect, playWrong } from '../../utils/playSound.js';
import { dbfPlayHtml } from './dbfPlayHtml.js';
import { bindDbfSave } from './bindDbfSave.js';
import { dbfKeys } from './dbfKeys.js';
import { finishDaily } from './finishDaily.js';
import { saveDaily } from './saveDaily.js';
import { t } from '../../i18n/t.js';

export function renderDailyQuestion(ctx, show) {
  const run = ctx.practice || ctx.run;
  const i = run.res.length;
  const q = ctx.qs[i];
  const root = document.getElementById('dbf');
  const hadFocus = root.contains(document.activeElement);
  let done = false;
  ctx.pick = null;
  document.getElementById('quiz-meta').textContent = t('daily.progress', { n: i + 1, total: ctx.qs.length });
  root.innerHTML = dbfPlayHtml(ctx, i, `<button type="button" class="dbf-cta" id="dbf-check" disabled>${t('daily.check')}</button>
    <p class="dbf-tip">${t('daily.tip')} <span class="dbf-tipk">${t('daily.tipKeys')}</span></p>`);
  const check = document.getElementById('dbf-check');
  root.querySelectorAll('.dbf-opt').forEach(b => b.addEventListener('click', () => {
    ctx.pick = b.dataset.id;
    root.querySelectorAll('.dbf-opt').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    check.disabled = false;
  }));
  check.addEventListener('click', () => {
    if (done || !ctx.pick) return;
    done = true;
    const chosen = ctx.pick;
    const right = chosen === q.correct;
    if (right) playCorrect(); else playWrong();
    if (!right && !ctx.practice) addToReview(q._storageKey, q.id);
    run.res.push(right ? 1 : 0);
    run.chosen.push(chosen);
    run.pending = true;
    run.done = run.res.length >= ctx.qs.length;
    saveDaily(ctx);
    if (run.done && !ctx.practice) finishDaily(ctx);
    ctx.focusNext = true;
    show(ctx);
  });
  bindDbfSave(q);
  dbfKeys();
  if (hadFocus) root.querySelector('.dbf-stem')?.focus({ preventScroll: true });
}
