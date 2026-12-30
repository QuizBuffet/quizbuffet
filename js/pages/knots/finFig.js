// The finished knot of a lesson, without the step arrows (the drawing the quiz shows).
import { KN } from '../../data/knots.js';
import { KNOT_FIGS } from '../../data/knotFigs.js';

export function finFig(id) {
  const k = KN.KNOTS.find(x => x.id === id);
  return { ...KNOT_FIGS[id][k.fin], a: [] };
}
