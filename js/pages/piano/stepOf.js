// A step by its number (1 to 15), clamped.
import { PN } from '../../data/piano.js';

export function stepOf(n) {
  return PN.STEPS[Math.min(Math.max(Number(n) || 1, 1), PN.STEPS.length) - 1];
}
