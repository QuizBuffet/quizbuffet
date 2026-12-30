// The points multiplier for a combo (right answers in a row so far, this one counted): 3 in a row
// pays x2, 6 pays x3, 9 pays x4 and it keeps climbing with no cap (owner 2026-12-30); a miss resets it.
import { MM } from '../../data/mentalMath.js';

export function comboX(combo) {
  return combo >= MM.COMBO_AT ? 1 + Math.floor(combo / MM.COMBO_AT) : 1;
}
