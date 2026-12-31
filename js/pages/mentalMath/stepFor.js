// Right answers in a row needed to leave a level (owner 2026-12-30: the higher the level, the more
// right answers before the next one): MM.STEP at levels 1 and 2, then one more every 2 levels,
// with no cap (3, 3, 4, 4, 5, 5, 6 ...). A miss starts the count over but never lowers the level.
import { MM } from '../../data/mentalMath.js';

export function stepFor(lv) {
  return MM.STEP + Math.floor((Math.max(1, lv) - 1) / 2);
}
