// Sets up the round's current term: a scramble (scrambleOrder.js, never the term or another
// term), empty slots, no hints, and the clock started now.
import { termLetters } from './termLetters.js';
import { scrambleOrder } from './scrambleOrder.js';

export function startScrTerm(ctx) {
  const term = ctx.byKey[ctx.s.keys[ctx.s.i]];
  const letters = termLetters(term.a);
  const forbidden = new Set(ctx.terms.filter(t => t.key.length === letters.length && t !== term).map(t => t.key));
  ctx.s.cur = { order: scrambleOrder(letters, forbidden), slots: letters.map(() => null), hints: 0, t0: Date.now(), sec: null, state: 'play' };
}
