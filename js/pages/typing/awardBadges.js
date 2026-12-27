// Marks every badge whose goal is now met as earned today (qb_typing.bd = { <id>: day }) and
// returns the ids just earned. Does not save: the caller does.
import { badgeStates } from './badgeStates.js';

export function awardBadges(store, kb, today) {
  const fresh = badgeStates(store, kb, today).filter(b => b.met && !b.earned).map(b => b.id);
  if (fresh.length) {
    store.bd = store.bd || {};
    for (const id of fresh) store.bd[id] = today;
  }
  return fresh;
}
