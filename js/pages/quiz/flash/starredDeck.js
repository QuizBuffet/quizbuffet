// The cards for one round of a starred deck (?deck=starred, the pool is already only the starred
// questions): due and new cards first as in buildDeck, then the starred cards not due yet, the
// soonest first, so every round has cards even when the schedule has none due.
import { buildDeck } from './buildDeck.js';
import { flashKey } from './flashKey.js';

export function starredDeck(pool, deck, today, size) {
  const first = buildDeck(pool, deck, today, Infinity);
  const taken = new Set(first);
  const later = pool.map(flashKey).filter(k => !taken.has(k))
    .sort((a, b) => (deck[a]?.[1] || 0) - (deck[b]?.[1] || 0));
  return [...first, ...later].slice(0, size);
}
