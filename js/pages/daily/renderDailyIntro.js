// Before today's counted run: the date, the rules, the streak, Start, and the countdown.
import { renderDailyLinks } from './renderDailyLinks.js';
import { renderCountdown } from './renderCountdown.js';
import { dailyStreakText } from './dailyStreakText.js';
import { newDailyRun } from './newDailyRun.js';
import { saveDaily } from './saveDaily.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { getLocale } from '../../i18n/getLocale.js';
import { t } from '../../i18n/t.js';

export function renderDailyIntro(ctx, show) {
  const date = fmtDate(`${ctx.day}T12:00:00Z`, 'long', getLocale(), { timeZone: 'UTC' });
  document.getElementById('quiz-meta').textContent = ctx.name;
  document.getElementById('answers').innerHTML = '';
  document.getElementById('explanation').innerHTML = '';
  document.getElementById('question').innerHTML = `<div class="dl-intro">
    <p class="dl-line">${t('daily.date', { date })}</p>
    <ul class="dl-rules">
      <li>${t('daily.rule1', { count: ctx.qs.length })}</li>
      <li>${t('daily.rule2')}</li>
      <li>${t('daily.rule3')}</li>
    </ul>
    <p class="dl-line">${dailyStreakText(ctx.scope)}</p>
    <button type="button" class="next-btn" id="next-btn">${t('daily.start')}</button>
    <div class="dl-links"></div>
  </div>`;
  renderDailyLinks(document.querySelector('.dl-links'), ctx);
  renderCountdown(ctx.reopen);
  document.getElementById('next-btn').addEventListener('click', () => {
    ctx.run = newDailyRun(ctx);
    saveDaily(ctx);
    show(ctx);
  });
}
