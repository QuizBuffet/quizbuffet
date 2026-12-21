// The tomato streak coin with the current streak, and a "x2" tag once the next solve pays double
// (streak at SCRAMBLE.ROW_AT or more). Returns HTML.
import { SCRAMBLE } from '../../../data/scramble.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function scrCoinHtml(streak) {
  const on = streak >= SCRAMBLE.ROW_AT;
  return `<span class="scr-coinw"><span class="scr-coin" role="img" aria-label="${t('scr.streak', { n: fmtNum(streak) })}">${fmtNum(streak)}</span>${on ? `<span class="scr-x2" title="${t('scr.doubleOn')}"><span aria-hidden="true">\u00d7${SCRAMBLE.ROW_X}</span><span class="scr-sr">${t('scr.doubleOn')}</span></span>` : ''}</span>`;
}
