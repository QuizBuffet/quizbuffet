// Seconds as short words: "45 s", "1 min 30 s", "2 min".
import { t } from '../../i18n/t.js';

export function fmtSec(s) {
  const m = Math.floor(s / 60), r = Math.round(s % 60);
  if (!m) return t('at.sec', { s: r });
  return r ? t('at.minSec', { m, s: r }) : t('at.min', { m });
}
