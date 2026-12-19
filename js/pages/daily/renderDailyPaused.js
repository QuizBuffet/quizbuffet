// /daily/ with today's counted run (or a practice replay) part-way: how far it got, and Continue
// (back to full-screen play). Shown after Exit and when the page opens on an unfinished run.
import { dailyFrame } from './dailyFrame.js';
import { dailyGrid } from './dailyGrid.js';
import { stopCountdown } from './stopCountdown.js';
import { t } from '../../i18n/t.js';

export function renderDailyPaused(ctx, show) {
  const run = ctx.practice || ctx.run;
  dailyFrame(ctx, false);
  stopCountdown();
  document.getElementById('quiz-meta').textContent = ctx.name;
  document.getElementById('answers').innerHTML = '';
  document.getElementById('explanation').innerHTML = '';
  document.getElementById('question').innerHTML = `<div class="dl-intro">
    <p class="dl-line">${t(ctx.practice ? 'daily.pausedPractice' : 'daily.paused', { n: run.res.length, total: ctx.qs.length })}</p>
    <p class="dl-grid" aria-hidden="true">${dailyGrid(run.res)}</p>
    <button type="button" class="next-btn" id="next-btn">${t('daily.continue')}</button>
  </div>`;
  document.getElementById('next-btn').addEventListener('click', () => {
    ctx.paused = false;
    show(ctx);
  });
}
