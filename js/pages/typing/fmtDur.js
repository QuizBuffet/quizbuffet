// Minutes as "3 h 20 min", "2 h" or "45 min" (at least 1 min).
import { t } from '../../i18n/t.js';

export function fmtDur(minutes) {
  const all = Math.max(1, Math.round(minutes));
  const h = Math.floor(all / 60);
  const m = all % 60;
  if (h && m) return t('typ.durHM', { h, m });
  return h ? t('typ.durH', { h }) : t('typ.durM', { m });
}
