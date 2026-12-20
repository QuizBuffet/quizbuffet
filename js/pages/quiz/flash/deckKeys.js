// The cards for the next round: the starred deck's rule (starredDeck.js) when the deck is the
// starred questions, else the normal due-then-new rule (buildDeck.js).
import { FLASH } from '../../../data/flashcards.js';
import { buildDeck } from './buildDeck.js';
import { starredDeck } from './starredDeck.js';

export function deckKeys(ctx, deck, today) {
  return (ctx.starred ? starredDeck : buildDeck)(ctx.pool, deck, today, FLASH.SESSION);
}
