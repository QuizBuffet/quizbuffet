// Round over: "Round done", the score on four big split-flap digits, a headline (every term
// solved: "Every letter in place.", 70% or more: "Sharp spelling.", else "Warming up."), how many
// were solved and the best streak, the progress dots, whether it beat the best round on this
// test, Another 10 (a new round) and Back to the test, then every term of the round with its
// points or "Skipped" in a closed list.
import { SCRAMBLE } from '../../../data/scramble.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { scrEsc } from './scrEsc.js';
import { startScrRound } from './startScrRound.js';
import { scrFlapHtml } from './scrFlapHtml.js';
import { scrDotsHtml } from './scrDotsHtml.js';
import { SCR_ARROW } from './scrIcons.js';

export function renderScrDone(ctx) {
  const { s } = ctx;
  const solved = s.res.filter(r => r.p != null).length;
  const total = s.res.length;
  const record = s.score > (s.prevBest || 0) && s.score > 0;
  const head = solved === total ? 'scr.headAll' : solved >= total * 0.7 ? 'scr.headGood' : 'scr.headWarm';
  const n = Math.min(SCRAMBLE.ROUND, ctx.terms.length);
  const rows = s.res.map(r => {
    const term = ctx.byKey[r.a];
    return `<li><span class="scr-r">${r.p != null ? t('scr.rowSolved', { n: fmtNum(r.p) }) : t('scr.rowSkipped')}</span><b>${scrEsc(r.a)}</b> ${term ? scrEsc(term.def) : ''}</li>`;
  }).join('');
  ctx.root.innerHTML = `<div class="scr scr-end">
    <div class="scr-emid">
      <p class="scr-kicker">${t('scr.done')}</p>
      ${scrFlapHtml(s.score, s.score, 'scr-flaps-big')}
      <p class="scr-sr">${t('scr.points', { count: s.score, n: fmtNum(s.score) })}</p>
      <h1 class="scr-head">${t(head)}</h1>
      <p class="scr-rules">${t('scr.doneLine', { count: total, n: fmtNum(total), solved: fmtNum(solved) })} ${t('scr.bestStreak', { n: fmtNum(s.bestStreak) })}</p>
      ${scrDotsHtml(s, 'scr-dots-big')}
      ${record ? `<p class="scr-snote scr-rec">${t('scr.record')}</p>` : s.prevBest ? `<p class="scr-snote">${t('scr.recordWas', { n: fmtNum(s.prevBest) })}</p>` : ''}
      <div class="scr-go scr-go-end">
        <button type="button" class="scr-cta scr-cta-tom scr-cta-big" id="scr-again">${t('scr.again', { n: fmtNum(n) })}${SCR_ARROW}</button>
        <a class="scr-qlink" href="${ctx.backLink}">${t('scr.back')}</a>
      </div>
      <details class="scr-listd"><summary>${t('scr.listTitle')}</summary><ol class="scr-list">${rows}</ol></details>
    </div>
  </div>`;
  const btn = ctx.root.querySelector('#scr-again');
  btn.addEventListener('click', () => startScrRound(ctx));
  btn.focus({ preventScroll: true });
}
