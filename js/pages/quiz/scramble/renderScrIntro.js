// Before a round: "<TEST> · N TERMS", the mode's name set in type blocks (scrTitleHtml.js; the
// heading itself is a hidden h1), the rules in one sentence, on a domain whether the round falls
// back to the whole test's terms, the best round so far, the tomato Start, "Practice the quiz
// instead", and the facts row (fast solve, hint, 3 in a row, your scores untouched; three on phones).
import { SCRAMBLE } from '../../../data/scramble.js';
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { scrEsc } from './scrEsc.js';
import { getScrBest } from './getScrBest.js';
import { startScrRound } from './startScrRound.js';
import { scrTitleHtml } from './scrTitleHtml.js';
import { SCR_ARROW } from './scrIcons.js';

export function renderScrIntro(ctx) {
  const n = Math.min(SCRAMBLE.ROUND, ctx.terms.length);
  const best = getScrBest(ctx.s.scope);
  const all = ctx.terms.length;
  const fact = (k, v, cls) => `<div class="scr-fact${cls ? ` ${cls}` : ''}"><dt class="scr-lab">${t(k)}</dt><dd>${v}</dd></div>`;
  ctx.root.innerHTML = `<div class="scr scr-start">
    <div class="scr-smid">
      <p class="scr-kicker">${scrEsc(t('scr.kicker', { name: ctx.name, count: all, n: fmtNum(all) }))}</p>
      <h1 class="scr-sr">${scrEsc(t('scr.title', { name: ctx.name }))}</h1>
      ${scrTitleHtml(t('mode.wordScramble'), ctx.lang)}
      <p class="scr-rules">${t('scr.rules', { cost: fmtNum(SCRAMBLE.HINT_COST) })}</p>
      ${ctx.wide ? `<p class="scr-snote">${t('scr.wide')}</p>` : ''}
      ${best ? `<p class="scr-snote">${t('scr.best', { score: fmtNum(best) })}</p>` : ''}
      <dl class="scr-facts">
        ${fact('scr.factFast', t('scr.ptsShort', { n: fmtNum(SCRAMBLE.START) }))}
        ${fact('scr.factHint', `<span class="scr-tomtext">\u2212${fmtNum(SCRAMBLE.HINT_COST)}</span>`)}
        ${fact('scr.factRow', `<span class="scr-dentext">\u00d7${fmtNum(SCRAMBLE.ROW_X)}</span>`)}
        ${fact('scr.factScores', t('scr.factUntouched'), 'scr-fact4')}
      </dl>
    </div>
    <div class="scr-go">
      <button type="button" class="scr-cta scr-cta-tom scr-cta-big" id="scr-start">${t('scr.start', { count: n, n: fmtNum(n) })}${SCR_ARROW}</button>
      <a class="scr-qlink" href="${modeLaunchUrl('practice', ctx.certSlug, ctx.domainSlug)}">${t('scr.practice')}</a>
    </div>
  </div>`;
  ctx.root.querySelector('#scr-start').addEventListener('click', () => startScrRound(ctx));
}
