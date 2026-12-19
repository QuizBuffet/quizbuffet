// The finished class quiz (the only screen once done, also after a reload): score, squares,
// minutes, the result code with Copy and WhatsApp to send it to the teacher, links to keep
// practising, and every question with its right answer.
import { copyText } from '../daily/copyText.js';
import { dailyGrid } from '../daily/dailyGrid.js';
import { classShareText } from './classShareText.js';
import { classReviewHtml } from './classReviewHtml.js';
import { esc } from './esc.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { t } from '../../i18n/t.js';

export function renderClassResult(ctx) {
  const run = ctx.run;
  const score = run.res.filter(Boolean).length;
  const total = run.res.length;
  const text = classShareText(ctx);
  const wa = `https://wa.me/?text=${encodeURIComponent(text)}`;
  document.getElementById('quiz-meta').textContent = t('teach.quizId', { id: ctx.id });
  document.getElementById('answers').innerHTML = '';
  document.getElementById('question').innerHTML = `<div class="cls-result">
    <h1 class="cls-h">${esc(ctx.title)}</h1>
    ${run.timedOut ? `<p class="cls-line cls-strong">${t('teach.timeUp')}</p>` : ''}
    <p class="cls-score">${esc(t('teach.score', { name: run.name, score, total, pct: fmtPct(Math.round(score / total * 100)) }))}</p>
    <p class="dl-grid" role="img" aria-label="${t('daily.gridAria', { score, total })}">${dailyGrid(run.res)}</p>
    <p class="cls-line">${t('teach.minutesUsed', { count: run.minutes })}</p>
    <h2 class="cls-h2">${t('teach.sendTitle')}</h2>
    <p class="cls-line">${t('teach.sendIntro')}</p>
    <p class="cls-code" id="cls-code">${run.code}</p>
    <div class="cls-share">
      <button type="button" class="cls-btn cls-btn-main" id="cls-copy">${t('teach.copyResult')}</button>
      <a class="cls-btn" href="${wa}" target="_blank" rel="noopener">${t('share.whatsapp')}</a>
    </div>
    <p class="cls-line" id="cls-copied" role="status"></p>
    <p class="cls-note">${t('teach.codeNote')}</p>
    <ul class="cls-links">${ctx.certs.map(c => `<li><a href="/${c.slug}/">${esc(t('teach.practiceMore', { name: c.name }))}</a></li>`).join('')}</ul>
  </div>`;
  document.getElementById('explanation').innerHTML = classReviewHtml(ctx);
  document.getElementById('cls-copy').addEventListener('click', async () => {
    const msg = document.getElementById('cls-copied');
    if (await copyText(text)) { msg.textContent = t('daily.copied'); return; }
    msg.innerHTML = `${t('daily.copyFail')}<textarea class="cls-text" readonly rows="4"></textarea>`;
    msg.querySelector('textarea').value = text;
    msg.querySelector('textarea').select();
  });
}
