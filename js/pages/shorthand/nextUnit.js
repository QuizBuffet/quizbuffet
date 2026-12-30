// The first lesson not passed yet in the book order, or null when every lesson is passed (Start
// then opens a review round), and the lessons open for Read it and Write it (passed ones plus the
// next).
import { SH } from '../../data/shorthand.js';

export function nextUnit(store) {
  return SH.UNITS.find(u => !(store.u[u.id] && store.u[u.id][2])) || null;
}

export function openUnits(store) {
  const next = nextUnit(store);
  return SH.UNITS.filter(u => (store.u[u.id] && store.u[u.id][2]) || u === next);
}
