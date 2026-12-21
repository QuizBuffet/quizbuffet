// The lifelines row under the tiles (each once per run): 50/50 hides two wrong answers, Skip
// passes with no penalty, Hint shows the first sentence of the correct explanation on the card.
// What was used on the current question is stored on the run, so a reload keeps it; a used
// lifeline stays visible, struck through, with "used" in its label. Computers also get the keys.
import { SD } from '../../../data/suddenDeath.js';
import { saveRun } from './saveRun.js';
import { stopSdTimer } from './sdTimer.js';
import { t } from '../../../i18n/t.js';

export function renderSdTools(ctx, q) {
  const { run } = ctx;
  const el = document.getElementById('sdb-life');
  const btns = SD.LIFELINES.map(id => {
    const left = run.life[id] || 0;
    return `<button type="button" class="sdb-pillbtn sdb-lifebtn sdb-life-${id}" data-life="${id}"${left ? '' : ' disabled'} aria-label="${t(`sd.${id}Aria`, { count: left })}">${t(`sd.${id}`)}</button>`;
  }).join('');
  el.innerHTML = `<span class="sdb-lab sdb-life-lab">${t('sd.lifelines')}</span><div class="sdb-lifes" role="group" aria-label="${t('sd.lifelines')}">${btns}</div><span class="sdb-keys">${t('sd.keys')}</span>`;

  el.querySelectorAll('.sdb-lifebtn:not(:disabled)').forEach(btn => btn.addEventListener('click', () => {
    if (!run.cur || document.querySelector('.sdb-tile.sdb-right')) return;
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
    ctx.next();
    document.querySelector('.sdb-lifebtn:not(:disabled)')?.focus();
  }));
}
