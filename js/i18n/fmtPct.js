// Formats a 0-100 value as a percentage: 25 gives "25%" in English and "25 %" (narrow
// no-break space) in French. English is pinned to en-US so the sign never moves with the
// visitor's browser locale.
import { intlLocale } from './intlLocale.js';

export function fmtPct(n, locale) {
  return new Intl.NumberFormat(intlLocale(locale) || 'en-US', {
    style: 'percent', maximumFractionDigits: 2,
  }).format(Number(n) / 100);
}
