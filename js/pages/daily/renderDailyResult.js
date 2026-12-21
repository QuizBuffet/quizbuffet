// The late edition: today's counted result, the only screen once it is done (until the Front page
// button). Kicker, a headline by score band, a deck with the score, what was filed for review and
// the streak, three boxes (Score, Streak, Filed for review), today's columns with their marks,
// Practice the same questions (not counted), Front page, Share on WhatsApp and Copy result, and
// the countdown to the next edition. After a practice replay a notice gives its score.
import { renderDailyShare } from './renderDailyShare.js';
import { renderCountdown } from './renderCountdown.js';
import { dailyReviewHtml } from './dailyReviewHtml.js';
import { dailyScore } from './dailyScore.js';
import { newDailyRun } from './newDailyRun.js';
import { dbfHeadHtml } from './dbfHeadHtml.js';
import { dbfFootHtml } from './dbfFootHtml.js';
import { dbfSquaresHtml } from './dbfSquaresHtml.js';
import { dbfHeadline } from './dbfHeadline.js';
import { getDailyStats } from '../../storage/getDailyStats.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { t } from '../../i18n/t.js';

export function renderDailyResult(ctx, show) {
  const { run } = ctx;
  const total = run.res.length;
  const score = dailyScore(run);
  const filed = total - score;
  const streak = getDailyStats(ctx.scope, ctx.day).streak;
  const deck = [t('daily.deckScore', { score: fmtNum(score), total: fmtNum(total) }),
    filed ? t('daily.deckFiled', { count: filed, n: fmtNum(filed) }) : t('daily.deckNone'),
    streak === 1 ? t('daily.deckStart') : t('daily.deckStreak', { count: streak, n: fmtNum(streak) })].join(' ');
  const box = (lab, val, unit = '') => `<div class="dbf-stat"><p class="dbf-lab">${lab}</p><p class="dbf-statv"><b>${val}</b>${unit ? `<small>${unit}</small>` : ''}</p></div>`;
  document.getElementById('quiz-meta').textContent = '';
  document.getElementById('dbf').innerHTML = `<article class="dbf-sheet dbf-result">
    ${dbfHeadHtml(ctx, false)}
    <div class="dbf-runrow">${dbfSquaresHtml(run.res, total)}<span class="dbf-runlab">${t('daily.runSoFar', { count: score, n: fmtNum(score) })}</span></div>
    <div class="dbf-grid">
      <div class="dbf-flow">
        <div class="dbf-main">
          ${ctx.note ? `<p class="dbf-status" role="status">${ctx.note}</p>` : ''}
          <p class="dbf-kicker">${t('daily.lateKicker')}</p>
          <h2 class="dbf-rhead">${dbfHeadline(score, total)}</h2>
          <p class="dbf-deck">${deck}</p>
          <div class="dbf-stats">${box(t('daily.boxScore'), fmtNum(score), `/ ${fmtNum(total)}`)}${box(t('daily.boxStreak'), fmtNum(streak), t('daily.dayUnit', { count: streak }))}${box(t('daily.boxFiled'), fmtNum(filed))}</div>
        </div>
        <aside class="dbf-side dbf-colside">${dailyReviewHtml(ctx)}<p class="dbf-small" data-clock="line" aria-hidden="true"></p></aside>
      </div>
      <div class="dbf-act">
        <button type="button" class="dbf-cta" id="dl-practice">${t('daily.practiceSame', { count: total })}</button>
        <button type="button" class="dbf-btn" id="dl-front">${t('daily.frontPage')}</button>
        <div class="dbf-share" id="dl-share-box"></div>
      </div>
    </div>
    ${dbfFootHtml('daily.footPlay')}
  </article>`;
  ctx.note = '';
  renderDailyShare(document.getElementById('dl-share-box'), ctx);
  renderCountdown(ctx.reopen);
  document.getElementById('dl-practice').addEventListener('click', () => {
    ctx.practice = newDailyRun(ctx);
    show(ctx);
  });
  document.getElementById('dl-front').addEventListener('click', () => {
    ctx.front = true;
    show(ctx);
  });
}
