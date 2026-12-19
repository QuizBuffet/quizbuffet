// Deck counts for the cards in pool: due (due today or overdue), fresh (never seen), learned
// (known last time, not due yet) and later (not known last time, back on a later day).
import { flashKey } from './flashKey.js';

export function flashCounts(pool, deck, today) {
  const c = { due: 0, fresh: 0, learned: 0, later: 0, next: 0 };
  for (const q of pool) {
    const e = deck[flashKey(q)];
    if (!e) c.fresh++;
    else if (e[1] <= today) c.due++;
    else {
      if (e[0] > 0) c.learned++; else c.later++;
      if (!c.next || e[1] < c.next) c.next = e[1];
    }
  }
  return c;
}
