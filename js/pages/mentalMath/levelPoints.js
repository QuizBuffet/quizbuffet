// Points a right answer earns before the combo and speed multipliers: MM.POINTS for levels 1 to 6,
// then 10 more for every level after (no top level on an endless round).
import { MM } from '../../data/mentalMath.js';

export function levelPoints(lv) {
  return MM.POINTS[lv - 1] || lv * 10;
}
