// Where each badge stands: [{ ...badge, have (the count so far), earned (the day it was earned, 0 when locked) }].
// The counts come from qb_typing: pages typed, the day streak, home row lessons passed on the
// keyboard in use, the best page speed and books finished.
import { TYPING } from '../../data/typing.js';
import { typStreak } from './typStreak.js';
import { lessonsFor } from './lessonsFor.js';

export function badgeStates(store, kb, today) {
  const home = TYPING.GROUPS[0];
  const have = {
    pages: store.tp || 0,
    streak: typStreak(store, today).best,
    home: lessonsFor(kb).slice(home.from, home.to).filter(l => (store.lessons || {})[l.id]).length,
    wpm: store.top || 0,
    books: Object.values(store.books || {}).filter(b => b.f).length,
  };
  return TYPING.BADGES.map(b => ({ ...b, have: have[b.kind], earned: (store.bd || {})[b.id] || 0, met: have[b.kind] >= b.n }));
}
