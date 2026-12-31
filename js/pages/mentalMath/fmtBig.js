// A score for a small tile (owner 2026-12-30: scores of 100,000 or 1,000,000 must still fit):
// the full number below 100,000, then the locale's short form (123.4K, 1.2M, 3.5B in English).
// Returns { text, full }: put full in the title and the screen reader words when they differ.
import { fmtNum } from '../../i18n/fmtNum.js';
import { intlLocale } from '../../i18n/intlLocale.js';

export function fmtBig(n) {
  const full = fmtNum(n);
  if (Math.abs(n) < 100000) return { text: full, full };
  const text = new Intl.NumberFormat(intlLocale(), { notation: 'compact', maximumFractionDigits: 1 }).format(n);
  return { text, full };
}
