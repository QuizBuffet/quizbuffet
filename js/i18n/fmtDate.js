// Formats a date (Date, ISO string or timestamp) in one of the site's three shapes.
// For English each shape keeps the locale the site used before i18n: en-US for "long"
// and "monthYear", the browser's own locale for "short". Other languages use the
// current locale (12 décembre 2026 in fr-CD). extra is merged into the Intl options,
// for example { timeZone: 'UTC' } in the build.
import { getLocale } from './getLocale.js';

const STYLES = {
  long: { opts: { year: 'numeric', month: 'long', day: 'numeric' }, en: 'en-US' },
  short: { opts: { month: 'short', day: 'numeric' }, en: undefined },
  monthYear: { opts: { month: 'short', year: 'numeric' }, en: 'en-US' },
};

export function fmtDate(value, style = 'long', locale = getLocale(), extra = {}) {
  const shape = STYLES[style] || STYLES.long;
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d)) return String(value);
  return d.toLocaleDateString(locale === 'en' ? shape.en : locale, { ...shape.opts, ...extra });
}
