// Seconds with one decimal in the page's locale (3.4, or 3,4 in French).
import { intlLocale } from '../../i18n/intlLocale.js';

export function fmtSecs(s) {
  return new Intl.NumberFormat(intlLocale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(s);
}
