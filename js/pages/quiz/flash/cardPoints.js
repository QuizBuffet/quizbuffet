// Base points a card is worth when graded Knew it (FLASH.POINTS by difficulty, easy when unknown).
import { FLASH } from '../../../data/flashcards.js';

export function cardPoints(q) {
  return FLASH.POINTS[q?.difficulty] || FLASH.POINTS.easy;
}
