// Piano note reading (/skills/piano/, see "Piano note reading" in CLAUDE.md): the order of notes
// follows Ferdinand Beyer, Vorschule im Klavierspiel, Op. 101 (Schott, Mainz, 1851). Page numbers
// are those of the Edition Peters revision by Adolf Ruthardt (Leipzig, about 1895), read from the
// public domain scan. Notes are scientific pitch names (middle C = C4, s = sharp, b = flat).
// clef: treble, bass, or grand (both staves; a note from C4 up sits on the treble staff, below it
// on the bass staff, and middle C on either). fresh: the notes the step adds, asked half the time.
const NAT = (from, to) => {
  const L = 'CDEFGAB', out = [];
  const idx = p => Number(p.slice(1)) * 7 + L.indexOf(p[0]);
  for (let d = idx(from); d <= idx(to); d++) out.push(`${L[d % 7]}${Math.floor(d / 7)}`);
  return out;
};
const SHARPS = ['Fs3', 'Fs4', 'Fs5'];
const MORE_SHARPS = ['Cs4', 'Cs5', 'Gs3', 'Gs4', 'Gs5', 'Ds4', 'Ds5'];
const BOTH_NAMES = ['Bb3', 'Bb4', 'Bb5', 'Eb4', 'Eb5', 'Ab3', 'Ab4', 'Db4', 'Db5', 'Gb4', 'Gb5', 'As3', 'As4', 'Cs3'];

export const PN = {
  PATH: '/skills/piano/',
  IMSLP: 'https://imslp.org/wiki/Vorschule_im_Klavierspiel,_Op.101_(Beyer,_Ferdinand)',
  ARCHIVE: 'https://archive.org/details/imslp-im-klavierspiel-op101-beyer-ferdinand',
  // A round is ROUND notes; a step is passed with PASS_RIGHT of them right, or PASS_RUN right in a row.
  ROUND: 20,
  PASS_RIGHT: 18,
  PASS_RUN: 10,
  STEPS: [
    { n: 1, clef: 'treble', notes: ['C4', 'D4', 'E4'], fresh: ['C4', 'D4', 'E4'], pages: '8' },
    { n: 2, clef: 'treble', notes: NAT('C4', 'G4'), fresh: ['F4', 'G4'], pages: '8, 11' },
    { n: 3, clef: 'treble', notes: NAT('C4', 'B4'), fresh: ['G4', 'A4', 'B4'], pages: '15' },
    { n: 4, clef: 'treble', notes: NAT('C4', 'D5'), fresh: ['C5', 'D5'], pages: '31-32' },
    { n: 5, clef: 'treble', notes: NAT('C5', 'G5'), fresh: ['E5', 'F5', 'G5'], pages: '32' },
    { n: 6, clef: 'treble', notes: NAT('G3', 'D4'), fresh: ['G3', 'A3', 'B3'], pages: '32-33' },
    { n: 7, clef: 'treble', notes: NAT('G5', 'D6'), fresh: ['A5', 'B5', 'C6', 'D6'], pages: '31' },
    { n: 8, clef: 'treble', notes: NAT('G3', 'E6'), fresh: ['E6', 'G3', 'A3', 'C6', 'D6'], pages: '35' },
    { n: 9, clef: 'bass', notes: NAT('C3', 'G3'), fresh: NAT('C3', 'G3'), pages: '40' },
    { n: 10, clef: 'bass', notes: NAT('G3', 'C4'), fresh: ['A3', 'B3', 'C4'], pages: '41-44' },
    { n: 11, clef: 'bass', notes: NAT('C2', 'C4'), fresh: NAT('C2', 'B2'), pages: '48' },
    { n: 12, clef: 'grand', notes: NAT('C2', 'E6'), fresh: NAT('C2', 'E6'), pages: '48-50' },
    { n: 13, clef: 'grand', notes: [...NAT('C3', 'C6').filter(p => p[0] !== 'F'), ...SHARPS], fresh: SHARPS, pages: '50-51' },
    { n: 14, clef: 'grand', notes: [...NAT('C3', 'C6'), ...SHARPS, ...MORE_SHARPS], fresh: MORE_SHARPS, pages: '53, 55, 57' },
    { n: 15, clef: 'grand', notes: [...NAT('C3', 'C6'), ...SHARPS, ...MORE_SHARPS, ...BOTH_NAMES], fresh: BOTH_NAMES, pages: '66, 6' },
  ],
};
