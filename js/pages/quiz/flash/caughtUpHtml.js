// "All caught up" and when the next card comes back (days from today; at least tomorrow).
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function caughtUpHtml(days) {
  const d = Math.max(1, days || 1);
  const next = d === 1 ? t('flash.nextTomorrow') : t('flash.nextIn', { count: d, n: fmtNum(d) });
  return `<p class="flc-line flc-strong">${t('flash.caughtUp')}</p><p class="flc-line">${next}</p>`;
}
