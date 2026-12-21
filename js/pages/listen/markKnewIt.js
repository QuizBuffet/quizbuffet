// Knew it, tapped while listening: the question goes into the cert's Flashcards schedule as a
// card known (one box up, see scheduleCard.js). No practice progress, no review flag.
import { getFlashDeck } from '../../storage/getFlashDeck.js';
import { saveFlashCard } from '../../storage/saveFlashCard.js';
import { flashKey } from '../quiz/flash/flashKey.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { scheduleCard } from '../quiz/flash/scheduleCard.js';
import { splitStorageKey } from '../../analytics/splitStorageKey.js';

export function markKnewIt(q) {
  const { cert } = splitStorageKey(q._storageKey);
  const key = flashKey(q);
  saveFlashCard(cert, key, scheduleCard(getFlashDeck(cert)[key], true, flashDay()));
}
