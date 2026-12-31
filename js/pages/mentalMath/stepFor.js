// Right answers needed to leave a level. Short levels, so players move up often (owner 2026-12-30: "we do
// not want people to give up on level 8"): MM.STEP (3) on every level up to 66, 4 up to 80, then one more
// every 10 levels with no cap (owner: the higher the level, the more right answers). A miss starts the
// count over but never lowers the level.
import { MM } from '../../data/mentalMath.js';

export function stepFor(lv) {
  return MM.STEP + (lv <= 66 ? 0 : lv <= 80 ? 1 : 1 + Math.ceil((lv - 80) / 10));
}
