// The multiplier the next Knew it scores with: 1 plus the Knew it in a row so far, at most FLASH.COMBO_MAX.
import { FLASH } from '../../../data/flashcards.js';

export function comboMult(combo) {
  return Math.min(FLASH.COMBO_MAX, 1 + (combo || 0));
}
