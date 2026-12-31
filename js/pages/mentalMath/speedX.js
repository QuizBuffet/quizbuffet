// The speed multiplier of a challenge answer (owner 2026-12-30: points compound with how many
// seconds the answer took): x2 within 3 seconds, x1.5 within 6, else x1 (MM.SPEED).
import { MM } from '../../data/mentalMath.js';

export function speedX(secs) {
  for (const [s, x] of MM.SPEED) if (secs <= s) return x;
  return 1;
}
