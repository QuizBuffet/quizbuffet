// Next [box, dueDay] for a card. Didn't know: box 0, back tomorrow. Knew it: one box up
// (a new card starts at box 1, three days), capped at the last box (FLASH.BOXES).
import { FLASH } from '../../../data/flashcards.js';

export function scheduleCard(entry, knew, today) {
  const last = FLASH.BOXES.length - 1;
  const box = knew ? Math.min(entry ? entry[0] + 1 : 1, last) : 0;
  return [box, today + FLASH.BOXES[box]];
}
