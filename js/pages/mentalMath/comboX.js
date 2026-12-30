// The points multiplier for a combo (right answers in a row so far, this one counted): the 3rd in
// a row and every one after it pays double (owner 2026-12-30); a miss resets the combo.
import { MM } from '../../data/mentalMath.js';

export function comboX(combo) {
  return combo >= MM.COMBO_AT ? MM.COMBO_X : 1;
}
