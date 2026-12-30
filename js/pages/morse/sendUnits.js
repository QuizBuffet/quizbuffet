// How long one character takes to send, in dot units (ITU-R M.1677-1 section 2): a dot is 1, a
// dash 3, and 1 of silence between the signals of the same character.
import { MORSE } from '../../data/morse.js';

export function sendUnits(code) {
  let n = 0;
  for (const s of code) n += s === '-' ? MORSE.DASH : 1;
  return n + Math.max(0, code.length - 1) * MORSE.GAP_SIGNAL;
}
