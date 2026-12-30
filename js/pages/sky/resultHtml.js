// The end of a round: right out of the round, the step result on a Start round (passed and the
// next step opened, or how many open it), the best, and what to do next.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';

export function resultHtml(r) {
  let step = '';
  if (r.mode === 'learn' && !r.review) {
    step = r.passed
      ? `<p class="mm-flag">${esc(r.last ? t('sky.passedLast', { n: r.step, total: r.figs }) : t('sky.passed', { n: r.step, m: r.step + 1 }))}</p>`
      : `<p class="sky-line">${esc(t('sky.notPassed', { pass: r.pass }))}</p>`;
  }
  const title = r.mode === 'learn' ? t('sky.mode.learn', { n: r.step }) : t(`sky.mode.${r.mode}`);
  const main = r.passed && !r.last ? `<button type="button" class="mm-btn mm-btn-gold" data-act="start">${esc(t('sky.nextStep'))}</button>` : `<button type="button" class="mm-btn mm-btn-gold" data-act="again">${esc(t('sky.again'))}</button>`;
  return `
      <div class="mm-card-wrap sky-end">
        <div class="mm-card">
          <p class="mm-card-top"><span>${esc(t('sky.done'))}</span><span>${esc(title)}</span></p>
          <p class="mm-card-n"><b>${fmtNum(r.right)}</b><span>${esc(t('sky.ofTotal', { total: r.total }))}</span></p>
          ${step}
          <p class="mm-card-best">${esc(t('sky.best', { right: r.best, total: r.total }))}</p>
          <p class="mm-card-site"><b>quizbuffet.com/skills/constellations</b></p>
        </div>
        <div class="mm-row">${main}<button type="button" class="mm-btn" data-act="home">${esc(t('sky.home'))}</button></div>
      </div>`;
}
