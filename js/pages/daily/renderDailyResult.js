// Today's counted result (the only screen once it is done): score, squares, streak, share,
// practice again (not counted), the countdown to the next daily, and today's questions.
import { renderDailyShare } from './renderDailyShare.js';
import { renderDailyLinks } from './renderDailyLinks.js';
import { renderCountdown } from './renderCountdown.js';
import { dailyReviewHtml } from './dailyReviewHtml.js';
import { dailyStreakText } from './dailyStreakText.js';
import { dailyGrid } from './dailyGrid.js';
import { dailyScore } from './dailyScore.js';
import { newDailyRun } from './newDailyRun.js';
import { t } from '../../i18n/t.js';

export function renderDailyResult(ctx, show) {
  const { run } = ctx;
  const vars = { name: ctx.name, score: dailyScore(run), total: run.res.length };
  document.getElementById('quiz-meta').textContent = t('daily.doneTitle', { name: ctx.name });
  document.getElementById('answers').innerHTML = '';
  document.getElementById('question').innerHTML = `<div class="dl-result">
    ${ctx.note ? `<p class="dl-line dl-strong">${ctx.note}</p>` : ''}
    <p class="dl-score">${t('daily.score', vars)}</p>
    <p class="dl-grid" role="img" aria-label="${t('daily.gridAria', vars)}">${dailyGrid(run.res)}</p>
    <p class="dl-line">${dailyStreakText(ctx.scope)}</p>
    <div id="dl-share-box"></div>
    <button type="button" class="next-btn" id="dl-practice">${t('daily.practiceAgain')}</button>
    <div class="dl-links"></div>
  </div>`;
  document.getElementById('explanation').innerHTML = dailyReviewHtml(ctx);
  ctx.note = '';
  renderDailyShare(document.getElementById('dl-share-box'), ctx);
  renderDailyLinks(document.querySelector('.dl-links'), ctx);
  renderCountdown(ctx.reopen);
  document.getElementById('dl-practice').addEventListener('click', () => {
    ctx.practice = newDailyRun(ctx);
    show(ctx);
  });
}
