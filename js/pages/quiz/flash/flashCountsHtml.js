// The deck counts (due today, new, learned) as table pills, plus a line for the cards not known
// last time that come back on a later day.
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { flashPill } from './flashPill.js';

export function flashCountsHtml(c) {
  return `<p class="flc-pills">${flashPill(c.due, t('flash.due'), 'white')}${flashPill(c.fresh, t('flash.new'), 'white')}${flashPill(c.learned, t('flash.learned'), 'white')}</p>
    ${c.later ? `<p class="flc-line">${t('flash.later', { count: c.later, n: fmtNum(c.later) })}</p>` : ''}`;
}
