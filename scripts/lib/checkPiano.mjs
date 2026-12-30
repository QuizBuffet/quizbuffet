// Music facts the piano game rests on, checked in code on every build (build-piano.mjs throws on
// the first failure): the lines and spaces of both staves (Beyer's page 4: treble lines E G B D F,
// spaces F A C E), the ledger lines each note needs, middle C and A 440, and every step's notes.
import { PN } from '../../js/data/piano.js';
import { pitch } from '../../js/pages/piano/pitch.js';
import { staffPos } from '../../js/pages/piano/staffPos.js';
import { staffOf } from '../../js/pages/piano/staffOf.js';

export function checkPiano() {
  const fail = m => { throw new Error(`piano: ${m}`); };
  const at = (n, clef, s, ledgers) => {
    const p = staffPos(n, clef);
    if (p.s !== s || p.ledgers.length !== ledgers) fail(`${n} on the ${clef} staff should be step ${s} with ${ledgers} ledger lines, got ${p.s} and ${p.ledgers.length}`);
  };
  ['E4', 'G4', 'B4', 'D5', 'F5'].forEach((n, i) => at(n, 'treble', i * 2, 0));
  ['F4', 'A4', 'C5', 'E5'].forEach((n, i) => at(n, 'treble', i * 2 + 1, 0));
  ['G2', 'B2', 'D3', 'F3', 'A3'].forEach((n, i) => at(n, 'bass', i * 2, 0));
  ['A2', 'C3', 'E3', 'G3'].forEach((n, i) => at(n, 'bass', i * 2 + 1, 0));
  [['C4', 1], ['B3', 1], ['A3', 2], ['G3', 2], ['G5', 0], ['A5', 1], ['B5', 1], ['C6', 2], ['D6', 2], ['E6', 3]].forEach(([n, l]) => at(n, 'treble', staffPos(n, 'treble').s, l));
  [['C4', 1], ['B3', 0], ['E2', 1], ['D2', 1], ['C2', 2]].forEach(([n, l]) => at(n, 'bass', staffPos(n, 'bass').s, l));
  if (staffPos('G4', 'treble').s !== 2 || staffPos('F3', 'bass').s !== 6) fail('the clefs mark G4 (second line) and F3 (fourth line)');
  if (pitch('C4').midi !== 60 || pitch('A4').midi !== 69) fail('middle C is MIDI 60, A4 is 69 (440 Hz)');
  if (pitch('Fs4').pc !== pitch('Gb4').pc || pitch('As3').pc !== pitch('Bb3').pc || pitch('Cs4').midi !== 61) fail('sharps and flats');
  if (PN.STEPS.length !== 15 || PN.STEPS.some((s, i) => s.n !== i + 1)) fail('steps 1 to 15 in order');
  for (const s of PN.STEPS) {
    if (new Set(s.notes).size !== s.notes.length) fail(`step ${s.n}: a note twice`);
    if (!s.fresh.every(n => s.notes.includes(n))) fail(`step ${s.n}: a fresh note not in the step`);
    for (const n of s.notes) {
      for (const coin of [0, 0.9]) {
        const staff = staffOf(n, s.clef, coin);
        if (s.clef !== 'grand' && staff !== s.clef) fail(`step ${s.n}: ${n} off its clef`);
        const p = staffPos(n, staff);
        if (p.ledgers.length > 3) fail(`step ${s.n}: ${n} needs ${p.ledgers.length} ledger lines`);
      }
      if (s.n < 13 && pitch(n).acc !== 0) fail(`step ${s.n}: no sharps or flats before step 13`);
    }
  }
  return true;
}
