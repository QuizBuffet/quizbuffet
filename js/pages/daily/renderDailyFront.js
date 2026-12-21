// The front page of the Daily Buffet: the masthead, the rules as a news story (headline, deck,
// two drop-cap columns), and the side panels (Streak report, Next edition, Today's run). Its
// one call to action follows the run: before today's run "Read today's edition" starts it; a
// run part-way (the paused screen after Exit on /daily/, or a reload there) says how far it got
// and continues; a finished day (the late edition's Front page button) goes back to the results.
import { renderDailyLinks } from './renderDailyLinks.js';
import { renderCountdown } from './renderCountdown.js';
import { dbfHeadHtml } from './dbfHeadHtml.js';
import { dbfFootHtml } from './dbfFootHtml.js';
import { dbfStreakHtml } from './dbfStreakHtml.js';
import { dbfNextHtml } from './dbfNextHtml.js';
import { dbfRunPanelHtml } from './dbfRunPanelHtml.js';
import { dailyScore } from './dailyScore.js';
import { newDailyRun } from './newDailyRun.js';
import { saveDaily } from './saveDaily.js';
import { t } from '../../i18n/t.js';

export function renderDailyFront(ctx, show) {
  const run = ctx.practice || ctx.run;
  const total = ctx.qs.length;
  const vars = { n: run ? run.res.length : 0, total };
  let status = '';
  let cta = t('daily.read');
  if (run && run.done) { status = t('daily.doneFront', { score: dailyScore(run), total }); cta = t('daily.readLate'); }
  else if (run) { status = t(ctx.practice ? 'daily.pausedPractice' : 'daily.paused', vars); cta = t('daily.continue'); }
  document.getElementById('quiz-meta').textContent = '';
  document.getElementById('dbf').innerHTML = `<article class="dbf-sheet dbf-front">
    ${dbfHeadHtml(ctx, true)}
    <div class="dbf-grid">
      <div class="dbf-flow">
        <div class="dbf-main">
          <h2 class="dbf-headline">${t('daily.extra', { count: total })}</h2>
          <p class="dbf-deck">${t('daily.deck')}</p>
          <div class="dbf-text"><p>${t('daily.col1')}</p><p>${t('daily.col2')}</p></div>
          ${status ? `<p class="dbf-status">${status}</p>` : ''}
        </div>
        <aside class="dbf-side">${dbfStreakHtml(ctx)}${dbfNextHtml()}${dbfRunPanelHtml(run, total)}</aside>
      </div>
      <div class="dbf-act"><button type="button" class="dbf-cta" id="next-btn">${cta}</button><div class="dbf-flinks"></div></div>
    </div>
    ${dbfFootHtml('daily.footFront')}
  </article>`;
  renderDailyLinks(document.querySelector('#dbf .dbf-flinks'), ctx);
  renderCountdown(ctx.reopen);
  document.getElementById('next-btn').addEventListener('click', () => {
    if (!run) { ctx.run = newDailyRun(ctx); saveDaily(ctx); }
    ctx.paused = false;
    ctx.front = false;
    show(ctx);
  });
}
