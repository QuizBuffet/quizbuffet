// Before a round: how many terms the test has (and, on a domain, whether the round falls back
// to the whole test's terms), how to play in four lines, the best round so far, and Start.
import { SCRAMBLE } from '../../../data/scramble.js';
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { scrEsc } from './scrEsc.js';
import { getScrBest } from './getScrBest.js';
import { startScrRound } from './startScrRound.js';

export function renderScrIntro(ctx) {
  const n = Math.min(SCRAMBLE.ROUND, ctx.terms.length);
  const best = getScrBest(ctx.s.scope);
  ctx.root.innerHTML = `<div class="scr scr-intro">
    <h1 class="scr-h">${scrEsc(t('scr.title', { name: ctx.name }))}</h1>
    <p class="scr-p">${t('scr.count', { count: ctx.terms.length, n: fmtNum(ctx.terms.length) })}</p>
    ${ctx.wide ? `<p class="scr-note">${t('scr.wide')}</p>` : ''}
    <ol class="scr-how">
      <li>${t('scr.how1')}</li>
      <li>${t('scr.how2', { cost: fmtNum(SCRAMBLE.HINT_COST) })}</li>
      <li>${t('scr.how3')}</li>
      <li>${t('scr.how4')}</li>
    </ol>
    ${best ? `<p class="scr-note">${t('scr.best', { score: fmtNum(best) })}</p>` : ''}
    <div class="scr-start"><button type="button" class="scr-btn scr-main" id="scr-start">${t('scr.start', { count: n, n: fmtNum(n) })}</button></div>
    <p class="scr-note"><a href="${modeLaunchUrl('practice', ctx.certSlug, ctx.domainSlug)}">${t('scr.practice')}</a></p>
  </div>`;
  const btn = ctx.root.querySelector('#scr-start');
  btn.addEventListener('click', () => startScrRound(ctx));
  btn.focus();
}
