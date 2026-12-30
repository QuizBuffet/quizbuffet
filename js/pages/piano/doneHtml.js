// The end of a round: right of 20, the best run in a row, passed or not (and the next step now
// open), then Next step or Try again, and Back to the steps.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { PN } from '../../data/piano.js';
import { esc } from '../mentalMath/esc.js';

export function doneHtml(r) {
  const last = r.step >= PN.STEPS.length;
  const msg = r.passed ? (last ? t('pn.doneAll') : t('pn.donePass', { n: r.step + 1, title: t(`pn.step.${r.step + 1}`) }))
    : t('pn.doneNot', { right: PN.PASS_RIGHT, total: PN.ROUND, run: PN.PASS_RUN });
  const main = r.passed && !last ? `<button type="button" class="mm-btn mm-btn-gold" data-act="step" data-step="${r.step + 1}">${esc(t('pn.nextStep'))}</button>`
    : `<button type="button" class="mm-btn mm-btn-gold" data-act="step" data-step="${r.step}">${esc(t('pn.tryAgain'))}</button>`;
  return `
      <div class="mm-card-wrap pn-donewrap">
        <div class="mm-card">
          <p class="mm-card-top"><span>${esc(t('pn.stepN', { n: r.step }))}</span><span>${esc(t(`pn.step.${r.step}`))}</span></p>
          <p class="mm-card-n"><b>${fmtNum(r.right)}</b><span>${esc(t('pn.ofTotal', { total: r.total }))}</span></p>
          <p class="mm-card-best">${esc(t('pn.bestRow', { n: r.bestRow }))}</p>
          <p class="${r.passed ? 'mm-flag' : 'pn-not'}">${esc(msg)}</p>
        </div>
        <div class="mm-row">${main}${r.passed ? `<button type="button" class="mm-btn" data-act="step" data-step="${r.step}">${esc(t('pn.again'))}</button>` : ''}<button type="button" class="mm-btn" data-act="home">${esc(t('pn.backSteps'))}</button></div>
      </div>`;
}
