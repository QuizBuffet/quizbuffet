// The score card once every case is closed: the date, points out of 10, cases solved, hints used,
// the rank, the share row and Start over (asks once more before it clears the ten cases).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { shareRowHtml } from '../mentalMath/shareRowHtml.js';
import { dtScore } from './dtScore.js';
import { rankOf } from './rankOf.js';
import { shareText } from './shareText.js';

export function doneHtml(store, cases, dateText, confirm) {
  const s = dtScore(store, cases);
  return `
      <div class="mm-card-wrap">
        <div class="mm-card">
          <p class="mm-card-top"><span>${esc(dateText)}</span><span>${esc(t('dt.cardKicker'))}</span></p>
          <p class="mm-card-n"><b>${fmtNum(s.points)}</b><span>${esc(t('dt.ofTotal', { total: s.total }))}</span></p>
          <dl class="mm-card-stats">
            <div><dt>${esc(t('dt.cardSolved'))}</dt><dd>${esc(t('dt.scoreOf', { n: s.right, total: s.total }))}</dd></div>
            <div><dt>${esc(t('dt.hintsUsed'))}</dt><dd>${fmtNum(s.hints)}</dd></div>
            <div><dt>${esc(t('dt.rank'))}</dt><dd>${esc(rankOf(s.points))}</dd></div>
          </dl>
          <p class="mm-card-site">${esc(t('dt.cardSite'))} <b>quizbuffet.com/skills/detective</b></p>
        </div>
        <p class="mm-share-lead">${esc(t('dt.shareLead'))}</p>
        ${shareRowHtml(shareText(s), 'detective')}
        <div class="mm-row">
          <button type="button" class="mm-btn mm-btn-gold" data-act="${confirm ? 'reset2' : 'reset'}">${esc(t(confirm ? 'dt.againConfirm' : 'dt.again'))}</button>
          <button type="button" class="mm-btn" data-act="home">${esc(t('dt.back'))}</button>
        </div>
      </div>`;
}
