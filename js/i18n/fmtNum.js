// Formats a number with the current locale's grouping and decimal marks
// (12 345 in fr-CD). Pass a locale to format for another one.
import { intlLocale } from './intlLocale.js';

export function fmtNum(n, locale) {
  return new Intl.NumberFormat(intlLocale(locale)).format(n);
}
