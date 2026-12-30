// The score card rank for a number of points.
import { t } from '../../i18n/t.js';
import { DT } from '../../data/detective.js';

export function rankOf(points) {
  let r = 0;
  DT.RANKS.forEach((min, i) => { if (points >= min) r = i; });
  return t(`dt.rank${r}`);
}
