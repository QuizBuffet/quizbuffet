// The end of a quiz: right answers out of the total, a new best line, the best kept on this
// device, Try again and All knots.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';

export function resultHtml(r) {
  return `
      <div class="kn-run kn-result">
        <h2 class="kn-name">${esc(t('kn.resultTitle'))}</h2>
        <p class="kn-score"><b>${fmtNum(r.right)}</b> ${esc(t('kn.ofTotal', { total: r.total }))}</p>
        ${r.newBest ? `<p class="kn-flag">${esc(t('kn.newBest'))}</p>` : ''}
        <p class="kn-best">${esc(t('kn.best', { score: fmtNum(r.best), total: r.total }))}</p>
        <p class="kn-safe-all" role="note">${esc(t('kn.safetyAll'))}</p>
        <div class="kn-foot kn-steps">
          <button type="button" class="mm-btn mm-btn-gold kn-next" data-act="quiz">${esc(t('kn.again'))}</button>
          <button type="button" class="mm-btn" data-act="home">${esc(t('kn.allKnots'))}</button>
        </div>
      </div>`;
}
