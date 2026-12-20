// Stars or unstars one question ("<domain>#<id>") of a cert; returns true when it is now starred.
// Fires the qb-starred-change window event.
import { getStarred } from './getStarred.js';

export function toggleStar(cert, key) {
  const list = getStarred(cert);
  const i = list.indexOf(key);
  if (i < 0) list.push(key); else list.splice(i, 1);
  try { localStorage.setItem(`qb_star_${cert}`, JSON.stringify(list)); } catch (_) {}
  // Live redraws (the Saved tab's My starred list) listen for this, like qb-saved-change.
  dispatchEvent(new CustomEvent('qb-starred-change', { detail: { cert, key, on: i < 0 } }));
  return i < 0;
}
