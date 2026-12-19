// Points for a solved term (SCRAMBLE in js/data/scramble.js): BASE, plus a speed bonus that is
// full within FULL_S + PER_LETTER_S per letter and falls to none ZERO_S seconds later (rounded to
// 5), minus HINT_COST per hint, never under FLOOR. Returns { total, base, speed, hint }.
import { SCRAMBLE as S } from '../../../data/scramble.js';

export function scrPoints(letterCount, seconds, hints) {
  const full = S.FULL_S + S.PER_LETTER_S * letterCount;
  const share = Math.min(1, Math.max(0, (full + S.ZERO_S - seconds) / S.ZERO_S));
  const speed = Math.round((S.SPEED_MAX * share) / 5) * 5;
  const hint = hints * S.HINT_COST;
  return { total: Math.max(S.FLOOR, S.BASE + speed - hint), base: S.BASE, speed, hint };
}
