// Points for a term (SCRAMBLE in js/data/scramble.js). worth: START minus DROP every STEP_S
// seconds, never under FLOOR; hint: HINT_COST per hint, taken off worth, never under 0; doubled
// when the streak before this term is ROW_AT or more (ROW_X). Returns { total, worth, hint, doubled }.
// The same numbers drive the fuse ("worth now") while the term is played.
import { SCRAMBLE as S } from '../../../data/scramble.js';

export function scrPoints(seconds, hints, streak) {
  const worth = Math.max(S.FLOOR, S.START - S.DROP * Math.floor(Math.max(0, seconds) / S.STEP_S));
  const hint = hints * S.HINT_COST;
  const doubled = streak >= S.ROW_AT;
  return { total: Math.max(0, worth - hint) * (doubled ? S.ROW_X : 1), worth, hint, doubled };
}
