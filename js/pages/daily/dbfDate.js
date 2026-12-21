// The daily's date in the page language: "Monday, December 21, 2026" (wide dateline) or
// "Dec 21, 2026" (phone). Always the UTC date of the set, not the phone's local day.
import { fmtDate } from '../../i18n/fmtDate.js';
import { getLocale } from '../../i18n/getLocale.js';

export function dbfDate(day, short = false) {
  const extra = short ? { month: 'short', timeZone: 'UTC' } : { weekday: 'long', timeZone: 'UTC' };
  return fmtDate(`${day}T12:00:00Z`, 'long', getLocale(), extra);
}
