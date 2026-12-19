// Round done: the score, how many terms were solved, the best streak, whether it beat the best
// round on this test, every term of the round with its points or "Skipped", then Play again
// (a new round) and Back to the test.
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { scrEsc } from './scrEsc.js';
import { startScrRound } from './startScrRound.js';

export function renderScrDone(ctx) {
  const { s } = ctx;
  const solved = s.res.filter(r => r.p != null).length;
  const record = s.score > (s.prevBest || 0) && s.score > 0;
  const rows = s.res.map(r => {
    const term = ctx.byKey[r.a];
    return `<li><span class="scr-r">${r.p != null ? t('scr.rowSolved', { n: fmtNum(r.p) }) : t('scr.rowSkipped')}</span><b>${scrEsc(r.a)}</b>${term ? scrEsc(term.def) : ''}</li>`;
  }).join('');
  ctx.root.innerHTML = `<div class="scr scr-done">
    <h1 class="scr-h">${t('scr.done')}</h1>
    <p class="scr-big">${t('scr.points', { count: s.score, n: fmtNum(s.score) })}</p>
    <p class="scr-p">${t('scr.doneLine', { count: s.res.length, n: fmtNum(s.res.length), solved: fmtNum(solved) })} ${t('scr.bestStreak', { n: fmtNum(s.bestStreak) })}</p>
    <p class="scr-p">${record ? t('scr.record') : s.prevBest ? t('scr.recordWas', { n: fmtNum(s.prevBest) }) : ''}</p>
    <div class="scr-start">
      <button type="button" class="scr-btn scr-main" id="scr-again">${t('scr.again')}</button>
      <a class="scr-btn" href="${ctx.backLink}">${t('scr.back')}</a>
    </div>
    <ol class="scr-list">${rows}</ol>
  </div>`;
  const btn = ctx.root.querySelector('#scr-again');
  btn.addEventListener('click', () => startScrRound(ctx));
  btn.focus();
}
