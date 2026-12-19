// Lifeline buttons under a Sudden Death question (each once per run): 50/50 hides two wrong
// answers, Skip passes with no penalty, Hint shows the first sentence of the correct
// explanation. What was used on the current question is stored, so a reload keeps it.
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { firstSentence } from '../../../utils/firstSentence.js';
import { SD } from '../../../data/suddenDeath.js';
import { saveRun } from './saveRun.js';
import { stopSdTimer } from './sdTimer.js';
import { t } from '../../../i18n/t.js';

export function renderSdTools(ctx, q) {
  const { run } = ctx;
  const el = document.getElementById('explanation');
  const btns = SD.LIFELINES.map(id => {
    const left = run.life[id] || 0;
    return `<button type="button" class="sd-tool" data-life="${id}"${left ? '' : ' disabled'} aria-label="${t(`sd.${id}Aria`, { count: left })}">${t(`sd.${id}`)}</button>`;
  }).join('');
  const hint = run.cur.hint ? `<p class="sd-hint">${t('sd.hintLabel')} ${formatQuizText(firstSentence(q.explanations[q.correct]))}</p>` : '';
  el.innerHTML = `<div class="sd-tools" role="group" aria-label="${t('sd.lifelines')}">${btns}</div>${hint}`;

  run.cur.removed.forEach(id => {
    const b = document.querySelector(`.answer-btn[data-id="${id}"]`);
    if (b) { b.disabled = true; b.classList.add('sd-out'); }
  });

  el.querySelectorAll('.sd-tool:not(:disabled)').forEach(btn => btn.addEventListener('click', () => {
    if (!run.cur || document.querySelector('.answer-btn.correct')) return;
    const id = btn.dataset.life;
    run.life[id] -= 1;
    run.used += 1;
    if (id === 'skip') { stopSdTimer(); run.cur = null; saveRun(run); ctx.next(); return; }
    if (id === 'fifty') {
      const wrong = q.answers.map(a => a.id).filter(a => a !== q.correct).sort(() => Math.random() - 0.5);
      run.cur.removed = wrong.slice(0, 2);
    }
    if (id === 'hint') run.cur.hint = true;
    saveRun(run);
    renderSdTools(ctx, q);
    el.querySelector('.sd-tool:not(:disabled)')?.focus();
  }));
}
