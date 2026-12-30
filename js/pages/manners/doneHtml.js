// The end of a round: the score card, a line for the score band, the best on this device, the
// share row, Play again, and the round's situations with your answer and ours.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { shareRowHtml } from '../mentalMath/shareRowHtml.js';
import { ansLabel } from './ansLabel.js';
import { shareText } from './shareText.js';

export function doneHtml(r) {
  const band = r.score >= 9 ? 2 : r.score >= 6 ? 1 : 0;
  const rows = r.items.map((it, k) => {
    const ok = r.got[k] === it.a;
    return `<li class="${ok ? 'at-ok' : 'at-no'}"><p class="mn-rs" lang="en">${esc(it.s)}</p><p class="at-yours"><span aria-hidden="true">${ok ? '&#10003;' : '&#10005;'}</span> ${esc(t('mn.yourAnswer', { answer: ansLabel(r.got[k]) }))}</p>${ok ? '' : `<p class="at-right">${esc(t('mn.ourAnswer', { answer: ansLabel(it.a) }))}</p>`}</li>`;
  }).join('');
  return `
      <div class="mm-card-wrap">
        <div class="mm-card">
          <p class="mm-card-top"><span>${esc(r.dateText)}</span><span>${esc(t('mn.doneKicker'))}</span></p>
          <p class="mm-card-n"><b>${r.score}</b><span>${esc(t('mn.ofTotal', { total: r.total }))}</span></p>
          ${r.newBest ? `<p class="mm-flag">${esc(t('mn.newBest'))}</p>` : ''}
          <p class="mn-band">${esc(t(`mn.band${band}`))}</p>
          <p class="mm-card-best">${esc(t('mn.best', { score: r.best, total: r.total }))}</p>
          <p class="mm-card-site"><b>quizbuffet.com/skills/manners</b></p>
        </div>
        <p class="mm-share-lead">${esc(t('mn.shareLead'))}</p>
        ${shareRowHtml(shareText(r.score, r.total), 'manners')}
        <div class="mm-row"><button type="button" class="mm-btn mm-btn-gold" data-act="start" id="mn-again">${esc(t('mn.again'))}</button></div>
        <h2 class="mm-h at-h">${esc(t('mn.reviewTitle'))}</h2>
        <ol class="mn-review">${rows}</ol>
      </div>`;
}
