// What a screen reader hears for a square: 'e4, white rook' or just 'e4'.
import { t } from '../../i18n/t.js';
import { sqName } from './sqName.js';

export function sqLabel(b, sq) {
  const p = b[sq];
  if (!p) return sqName(sq);
  return t('ch.sqLabel', { sq: sqName(sq), piece: t(`ch.pc.${p === p.toUpperCase() ? 'w' : 'b'}${p.toLowerCase()}`) });
}
