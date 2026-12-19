// Stores one card's [box, dueDay] in the cert's flashcard schedule (see getFlashDeck.js).
import { getFlashDeck } from './getFlashDeck.js';

export function saveFlashCard(cert, key, entry) {
  try {
    const deck = getFlashDeck(cert);
    deck[key] = entry;
    localStorage.setItem(`qb_flash_${cert}`, JSON.stringify(deck));
  } catch (_) {}
}
