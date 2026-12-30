// The difficulty word of a case number (Easy, Medium, Hard).
import { t } from '../../i18n/t.js';
import { DT } from '../../data/detective.js';

export function levelOf(id) {
  const i = DT.LEVELS.findIndex(([a, b]) => id >= a && id <= b);
  return t(`dt.level${Math.max(0, i) + 1}`);
}
