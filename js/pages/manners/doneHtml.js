// The end of a sitting: the white score card (a title for the score, the number, one mark per
// situation, how many are left, Keep going, back to the Other Side), then the share row and this
// sitting's situations with your answer and ours.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { shareRowHtml } from '../mentalMath/shareRowHtml.js';
import { bandOf } from './bandOf.js';
import { barHtml } from './barHtml.js';
import { reviewHtml } from './reviewHtml.js';
import { shareText } from './shareText.js';

export function doneHtml(r) {
  const marks = r.items.map((it, k) => `<i class="${r.got[k] === it.a ? 'mn-m-r' : 'mn-m-w'}">${r.from + k + 1}</i>`).join('');
  return `
      <div class="mn-end">
        ${barHtml(r.score)}
        <div class="mn-card mn-endcard">
          <p class="mn-lab">${esc(t('mn.doneKicker'))}</p>
          <h2 class="mn-band">${esc(t(`mn.band${bandOf(r.score, r.total)}`))}</h2>
          <p class="mn-n"><b>${r.score}</b><span>${esc(t('mn.ofTotal', { total: r.total }))}</span></p>
          <p class="mn-marks" aria-hidden="true">${marks}</p>
          <p class="mn-bestline">${esc(t(r.seen < r.all ? 'mn.leftLine' : 'mn.allSeen', { count: r.all - r.seen, seen: fmtNum(r.seen), total: fmtNum(r.all) }))}</p>
          <button type="button" class="mn-gold" data-act="start" id="mn-again">${esc(t(r.seen < r.all ? 'mn.keepGoing' : 'mn.again'))}</button>
          <a class="mn-line" href="/skills/">${esc(t('mn.back'))}</a>
        </div>
        <p class="mn-sharelead">${esc(t('mn.shareLead'))}</p>
        ${shareRowHtml(shareText(r.score, r.total), 'manners')}
        ${reviewHtml(r)}
      </div>`;
}
