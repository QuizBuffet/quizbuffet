// The name of a piano key (pitch class 0 to 11) for the player's pick: a white key's letter, a
// black key's sharp name, or both names from step 15 (where flats are asked too).
import { noteName } from './noteName.js';

const WHITE = { 0: 'C', 2: 'D', 4: 'E', 5: 'F', 7: 'G', 9: 'A', 11: 'B' };
const BLACK = { 1: ['C', 'D'], 3: ['D', 'E'], 6: ['F', 'G'], 8: ['G', 'A'], 10: ['A', 'B'] };

export function keyName(pc, both = false) {
  if (WHITE[pc]) return noteName(`${WHITE[pc]}4`);
  const [s, f] = BLACK[pc];
  return both ? `${noteName(`${s}s4`)} / ${noteName(`${f}b4`)}` : noteName(`${s}s4`);
}
