// A note from its name ('C4', 'Fs4' F sharp, 'Bb3' B flat; middle C = C4): its letter, accidental
// (1 sharp, -1 flat, 0 natural), octave, diatonic number d (octave x 7 + letter, which sets its
// place on the staff), MIDI number and pitch class (0 = C ... 11 = B, which key on the piano).
const LETTERS = 'CDEFGAB';
const SEMI = [0, 2, 4, 5, 7, 9, 11];

export function pitch(name) {
  const m = /^([A-G])([sb]?)(\d)$/.exec(name);
  if (!m) throw new Error(`bad note name ${name}`);
  const li = LETTERS.indexOf(m[1]);
  const acc = m[2] === 's' ? 1 : m[2] === 'b' ? -1 : 0;
  const octave = Number(m[3]);
  const midi = 12 * (octave + 1) + SEMI[li] + acc;
  return { name, letter: m[1], li, acc, octave, d: octave * 7 + li, midi, pc: ((midi % 12) + 12) % 12 };
}
