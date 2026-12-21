// The late edition's headline by score band: every one right, 70% or more, 40% or more, else.
import { t } from '../../i18n/t.js';

export function dbfHeadline(score, total) {
  const r = total ? score / total : 0;
  return t(r >= 1 ? 'daily.headAll' : r >= 0.7 ? 'daily.headHigh' : r >= 0.4 ? 'daily.headMid' : 'daily.headLow');
}
