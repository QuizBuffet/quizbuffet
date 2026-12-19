// Before a run: the rules in four lines, this test's records, the timer option (remembered in
// qb_sd_timer), Start, and a way back to plain practice.
import { SD } from '../../../data/suddenDeath.js';
import { getSuddenBest } from '../../../storage/getSuddenBest.js';
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { saveRun } from './saveRun.js';
import { t } from '../../../i18n/t.js';

export function renderSdIntro(ctx) {
  const { run } = ctx;
  const best = getSuddenBest(run.scope);
  const { cert, domain } = splitStorageKey(run.scope);
  const records = best.clean || best.help
    ? t('sd.bests', { clean: fmtNum(best.clean), help: fmtNum(best.help) }) : t('sd.noRecord');
  document.getElementById('quiz-meta').textContent = t('sd.title', { name: ctx.name });
  document.getElementById('question-timer').textContent = '';
  document.getElementById('answers').innerHTML = '';
  document.getElementById('explanation').innerHTML = '';
  document.getElementById('question').innerHTML = `<div class="sd-intro">
    <ul class="sd-rules">
      <li>${t('sd.rule1')}</li>
      <li>${t('sd.rule2', { every: SD.HEART_EVERY, max: SD.HEART_MAX })}</li>
      <li>${t('sd.rule3')}</li>
      <li>${t('sd.rule4')}</li>
    </ul>
    <p class="sd-line">${records}</p>
    <label class="sd-timer-opt"><input type="checkbox" id="sd-timer"${run.timer ? ' checked' : ''}> ${t('sd.timer', { count: SD.SECONDS })}</label>
    <button type="button" class="next-btn" id="next-btn">${t('sd.start')}</button>
    <p class="sd-line"><a href="${modeLaunchUrl('practice', cert, domain === '__mix__' ? null : domain)}">${t('sd.practice')}</a></p>
  </div>`;

  document.getElementById('sd-timer').addEventListener('change', e => {
    run.timer = e.target.checked;
    try { localStorage.setItem('qb_sd_timer', run.timer ? '1' : '0'); } catch (_) {}
    saveRun(run);
  });
  document.getElementById('next-btn').addEventListener('click', () => {
    run.status = 'play';
    saveRun(run);
    ctx.next();
  });
}
