// The cards for one session: every due card first (most overdue, then lowest box, first), then
// new cards in pool order (file order for a domain, shuffled across domains for a cert), up to size.
import { flashKey } from './flashKey.js';

export function buildDeck(pool, deck, today, size) {
  const due = [];
  const fresh = [];
  for (const q of pool) {
    const k = flashKey(q);
    const e = deck[k];
    if (!e) fresh.push(k);
    else if (e[1] <= today) due.push([k, e]);
  }
  due.sort((x, y) => x[1][1] - y[1][1] || x[1][0] - y[1][0]);
  return [...due.map(d => d[0]), ...fresh].slice(0, size);
}
