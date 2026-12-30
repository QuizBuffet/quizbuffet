// Where a note sits on its staff: s = steps above the bottom line (0 bottom line, 1 first space,
// 8 top line; each step is a line or a space) and the ledger lines it needs (their s values).
// Treble bottom line is E4, bass bottom line is G2.
import { pitch } from './pitch.js';

const BOTTOM = { treble: pitch('E4').d, bass: pitch('G2').d };

export function staffPos(name, clef) {
  const s = pitch(name).d - BOTTOM[clef];
  const ledgers = [];
  for (let l = -2; l >= s; l -= 2) ledgers.push(l);
  for (let l = 10; l <= s; l += 2) ledgers.push(l);
  return { s, ledgers };
}
