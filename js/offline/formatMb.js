// Bytes as megabytes with one decimal in the current locale ("2.4", "2,4"); never "0.0".
import { intlLocale } from '../i18n/intlLocale.js';

export function formatMb(bytes) {
  const mb = Math.max(0.1, bytes / 1048576);
  return new Intl.NumberFormat(intlLocale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(mb);
}
