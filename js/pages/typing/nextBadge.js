// The badge to aim for next: the first one not earned yet that counts pages typed, else the
// first one not earned (a row of badgeStates.js), or null when every badge is earned.
import { badgeStates } from './badgeStates.js';

export function nextBadge(store, kb, today) {
  const open = badgeStates(store, kb, today).filter(b => !b.earned);
  return open.find(b => b.kind === 'pages') || open[0] || null;
}
