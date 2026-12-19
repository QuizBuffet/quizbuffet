// A manifest's version date (YYYY-MM-DD) as the long localized date, read as UTC.
import { fmtDate } from '../i18n/fmtDate.js';

export function fmtSavedDate(day) {
  return fmtDate(`${day}T00:00:00Z`, 'long', undefined, { timeZone: 'UTC' });
}
