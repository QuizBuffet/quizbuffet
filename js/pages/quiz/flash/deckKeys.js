// The cards for the next round: the starred deck's rule (starredDeck.js) when the deck is the
// starred questions, else the normal due-then-new rule (buildDeck.js), cut to size (the size
// chosen on the start screen, getFlashSize.js; "all" deals every card the rule gives).
import { buildDeck } from './buildDeck.js';
import { starredDeck } from './starredDeck.js';

export function deckKeys(ctx, deck, today, size) {
  return (ctx.starred ? starredDeck : buildDeck)(ctx.pool, deck, today, size === 'all' ? Infinity : size);
}
