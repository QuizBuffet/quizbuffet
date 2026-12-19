// "45 s", "1 min", "2 min 5 s" in the page language (pace.* keys).
import { t } from '../../i18n/t.js';

export function fmtDuration(seconds) {
  const total = Math.max(1, Math.round(seconds));
  const m = Math.floor(total / 60), s = total % 60;
  if (!m) return t('pace.sec', { s });
  return s ? t('pace.minSec', { m, s }) : t('pace.min', { m });
}
