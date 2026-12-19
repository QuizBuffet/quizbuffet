// Didn't know, tapped while listening: the question goes to the review pile like a Sudden Death
// miss (flagged for the domain's Review Flagged, counted in Weak Spots) and into the cert's
// Flashcards schedule as a card not known (box 0, back tomorrow). No practice progress.
import { addToReview } from '../../storage/addToReview.js';
import { getFlashDeck } from '../../storage/getFlashDeck.js';
import { saveFlashCard } from '../../storage/saveFlashCard.js';
import { flashKey } from '../quiz/flash/flashKey.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { scheduleCard } from '../quiz/flash/scheduleCard.js';
import { splitStorageKey } from '../../analytics/splitStorageKey.js';

export function markDidntKnow(q) {
  addToReview(q._storageKey, q.id);
  const { cert } = splitStorageKey(q._storageKey);
  const key = flashKey(q);
  saveFlashCard(cert, key, scheduleCard(getFlashDeck(cert)[key], false, flashDay()));
}
