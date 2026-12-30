// The end of a round: right answers out of 10 (big), a new best, the best for this way to play,
// the share row, Play again and Home, then every line of the round with its source link.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { shareRowHtml } from '../mentalMath/shareRowHtml.js';
import { quoteHtml } from './quoteHtml.js';
import { sourceHtml } from './sourceHtml.js';
import { shareText } from './shareText.js';

export function resultHtml(r, bank) {
  const rows = r.qs.map((q, i) => {
    const ok = r.got[i] === q.ans;
    const ids = Array.isArray(q.l) ? q.l : [q.l];
    return `<li class="${ok ? 'fw-ok' : 'fw-no'}"><p class="fw-yours"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(t(ok ? 'fw.revRight' : 'fw.revWrong'))}</p>${ids.map(id => `${quoteHtml(bank.line[id], { fill: q.m === 'finish' })}${sourceHtml(bank.doc[bank.line[id].d])}`).join('')}</li>`;
  }).join('');
  return `
      <div class="mm-card-wrap fw-end">
        <div class="mm-card">
          <p class="mm-card-top"><span>${esc(r.dateText)}</span><span>${esc(t(`fw.mode.${r.mode}`))}</span></p>
          <p class="mm-card-n"><b>${fmtNum(r.right)}</b><span>${esc(t('fw.ofTotal', { total: r.total }))}</span></p>
          ${r.newBest ? `<p class="mm-flag">${esc(t('fw.newBest'))}</p>` : ''}
          <p class="mm-card-best">${esc(t('fw.best', { n: fmtNum(r.best), total: r.total }))}</p>
          <p class="mm-card-site">${esc(t('fw.cardSite'))} <b translate="no">quizbuffet.com/skills/famous-words</b></p>
        </div>
        <p class="mm-share-lead">${esc(t('fw.shareLead'))}</p>
        ${shareRowHtml(shareText(r.right, r.total), 'famous_words')}
        <div class="mm-row"><button type="button" class="mm-btn mm-btn-gold" data-act="start" data-mode="${r.mode}">${esc(t('fw.again'))}</button><button type="button" class="mm-btn" data-act="home">${esc(t('fw.home'))}</button></div>
        <h2 class="mm-h fw-h">${esc(t('fw.reviewTitle'))}</h2>
        <ol class="fw-rev">${rows}</ol>
      </div>`;
}
