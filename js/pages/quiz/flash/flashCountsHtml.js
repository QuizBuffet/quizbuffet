// The three deck counts (due today, new, learned) as a small row, plus a line for the cards not
// known last time that come back on a later day.
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function flashCountsHtml(c) {
  const cell = (n, key) => `<li><b>${fmtNum(n)}</b> <span>${t(key)}</span></li>`;
  return `<ul class="flc-counts">${cell(c.due, 'flash.due')}${cell(c.fresh, 'flash.new')}${cell(c.learned, 'flash.learned')}</ul>
    ${c.later ? `<p class="flc-line">${t('flash.later', { count: c.later, n: fmtNum(c.later) })}</p>` : ''}`;
}
