// The round size chips on the start screen (10, 20, 30, 50, All; single choice, aria-pressed).
// Sizes above the cards available are hidden (All stays); with 10 cards or fewer there is no
// choice to make and nothing is drawn. A stored size above what is available deals everything,
// so All shows pressed.
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

const SIZES = [10, 20, 30, 50];

export function sizePickerHtml(size, avail) {
  if (avail <= 10) return '';
  const on = size === 'all' || size >= avail ? 'all' : size;
  const chip = (v, label) => `<button type="button" class="flc-size-btn" data-size="${v}" aria-pressed="${on === v}">${label}</button>`;
  return `<div class="flc-size" role="group" aria-label="${t('flash.sizeLabel')}">
    ${SIZES.filter(v => v < avail).map(v => chip(v, fmtNum(v))).join('')}${chip('all', t('flash.sizeAll'))}
  </div>`;
}
