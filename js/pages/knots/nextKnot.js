// The lesson Start opens: the trucker's hitch for a new player (owner rule), else the first lesson
// not done yet; null once every lesson is done (Start then opens the quiz).
import { KN } from '../../data/knots.js';

export function nextKnot(store) {
  const k = KN.KNOTS.find(x => !store.done?.[x.id]);
  return k ? k.id : null;
}
