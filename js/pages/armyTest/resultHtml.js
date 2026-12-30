// The end: a card with the date, the score out of the total, each part's score, the best, the
// for-fun notice, the share row, Take it again, and the review of every question.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { shareRowHtml } from '../mentalMath/shareRowHtml.js';
import { rightOf } from './rightOf.js';
import { shareText } from './shareText.js';
import { reviewHtml } from './reviewHtml.js';

export function resultHtml(r) {
  const rows = r.parts.map(p => `<div><dt>${esc(t(`at.part.${p.id}`))}</dt><dd>${esc(t('at.partScore', { right: p.items.filter((x, i) => rightOf(x, p.got[i])).length, total: p.items.length }))}</dd></div>`).join('');
  return `
      <div class="mm-card-wrap">
        <div class="mm-card at-card">
          <p class="mm-card-top"><span>${esc(r.dateText)}</span><span>${esc(t('at.cardKicker'))}</span></p>
          <p class="mm-card-n"><b>${fmtNum(r.score)}</b><span>${esc(t('at.ofTotal', { total: r.total }))}</span></p>
          ${r.newBest ? `<p class="mm-flag">${esc(t('at.newBest'))}</p>` : ''}
          <dl class="at-card-parts">${rows}</dl>
          <p class="mm-card-best">${esc(t('at.best', { score: fmtNum(r.best), total: r.total }))}</p>
          <p class="mm-card-site">${esc(t('at.cardFun'))} <b>quizbuffet.com/iq-test</b></p>
        </div>
        <p class="mm-share-lead">${esc(t('at.shareLead'))}</p>
        ${shareRowHtml(shareText(r.score, r.total), 'army_test')}
        <div class="mm-row"><button type="button" class="mm-btn mm-btn-gold" data-act="start">${esc(t('at.again'))}</button></div>
        <h2 class="mm-h at-h">${esc(t('at.reviewTitle'))}</h2>
        ${reviewHtml(r.parts)}
      </div>`;
}
