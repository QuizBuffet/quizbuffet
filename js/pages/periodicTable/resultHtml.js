// The end of a round: the card (right of total, the step played, a new best, a step moved up),
// Play again and Back to the start, then every question with the player's answer and the right one.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { elementOf } from './elementOf.js';
import { rangeText } from './rangeText.js';

export function resultHtml(r) {
  const rows = r.list.map((q, i) => {
    const got = r.got[i], ok = got === q.z, el = elementOf(q.z);
    return `<li class="${ok ? 'at-ok' : 'at-no'}"><p class="pt-rq"><b translate="no">${esc(el.s)}</b> ${esc(el.n)} · ${el.z} <span>(${esc(t(`pt.mode.${q.kind}`))})</span></p>${ok ? `<p class="at-yours">&#10003; ${esc(t('pt.right'))}</p>` : `<p class="at-yours">&#10007; ${esc(t('pt.yourAnswer', { a: `${elementOf(got).s} · ${elementOf(got).n}` }))}</p>`}</li>`;
  }).join('');
  return `
      <div class="mm-card-wrap">
        <div class="mm-card">
          <p class="mm-card-top"><span>${esc(t(`pt.mode.${r.mode}`))}</span><span>${esc(t('pt.stepChip', { step: r.step }))}</span></p>
          <p class="mm-card-n"><b>${fmtNum(r.right)}</b><span>${esc(t('pt.ofTotal', { total: r.list.length }))}</span></p>
          ${r.newBest ? `<p class="mm-flag">${esc(t('pt.newBest'))}</p>` : ''}
          ${r.stepUp ? `<p class="mm-flag">${esc(t('pt.stepUp', { step: r.stepUp, range: rangeText(r.stepUp) }))}</p>` : ''}
          <p class="mm-card-best">${esc(rangeText(r.step))}</p>
          <p class="mm-card-site"><b>quizbuffet.com/skills/periodic-table</b></p>
        </div>
        <div class="mm-row"><button type="button" class="mm-btn mm-btn-gold" data-act="again" id="pt-again">${esc(t('pt.again'))}</button><button type="button" class="mm-btn" data-act="home">${esc(t('pt.home'))}</button></div>
        <h2 class="mm-h at-h">${esc(t('pt.reviewTitle'))}</h2>
        <ol class="pt-review">${rows}</ol>
      </div>`;
}
