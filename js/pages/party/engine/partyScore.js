// Points for one right answer (main game, not the finale), worked out on the host phone only:
// the question's value, plus a speed bonus (up to PARTY.SPEED_MAX of the value, full when the
// answer reached the host within SPEED_FULL_MS of the question showing, none from SPEED_ZERO_MS,
// rounded to 10), times COMBO_X once the player has COMBO_AT wins in a row, times LAST_X on the
// last question. ms: null when no time was recorded (no speed bonus).
import { PARTY } from '../../../data/party.js';

export function partyScore(base, ms, streak, double) {
  const f = ms == null ? 0 : Math.max(0, Math.min(1, (PARTY.SPEED_ZERO_MS - ms) / (PARTY.SPEED_ZERO_MS - PARTY.SPEED_FULL_MS)));
  const speed = Math.round((base * PARTY.SPEED_MAX * f) / 10) * 10;
  const combo = streak >= PARTY.COMBO_AT;
  const mult = (combo ? PARTY.COMBO_X : 1) * (double ? PARTY.LAST_X : 1);
  return { base, speed, combo, double: !!double, mult, gained: (base + speed) * mult };
}
