// Shorthand (/skills/shorthand/, see "Shorthand" in CLAUDE.md): the strokes of lessons 1 and 2 and
// the word-signs of lesson 1 of Gregg Shorthand, New and Revised Edition (Gregg Publishing, 1916;
// archive.org greggshorthanda00greggoog). Every form is REDRAWN here as numbers, never copied from
// the scan. Units: 1 = the length of K as drawn; y grows downward (SVG). A path goes from where the
// pen starts to where it stops, so drawing it in order shows the book's direction.
// js/pages/shorthand/checkStrokes.js checks all of this at build time (direction, curve side,
// lengths against PLATE, pairs told apart by length); the build throws on any mismatch.
export const SH = {
  PATH: '/skills/shorthand/',
  SOURCE: 'https://archive.org/details/greggshorthanda00greggoog',
  ROUND: 12,
  FREE: 10,
  PASS: 0.7,
  // Chord lengths (pen start to pen stop) measured in pixels on the 1916 page images at 2724px
  // wide: [alphabet plate (p. 1 for lesson 1, p. 8 for lesson 2), word-sign table (p. 6)].
  // A null is a form that plate does not show. Circles are their width.
  PLATE: {
    k: [105, 100], g: [225, 205], r: [105, 105], l: [245, 180], n: [75, 70], m: [185, 165],
    t: [55, 70], d: [167, 178], th: [null, 83], cL: [null, 60], cS: [null, 22],
    p: [103, null], b: [195, null], f: [95, null], v: [175, null], ch: [91, null], j: [200, null], sh: [54, null],
  },
  // The consonants. kind: curve (one cubic: start, control 1, control 2, end), line, dot.
  // dir: fwd (left to right, about level), up (struck upward from the line), down (written downward).
  // bulge: which side of the straight start-to-end line the curve swells to. fam: forms told
  // apart only by length (K and G, Ch, J and Sh...). look: the caption key sh.look.<look>.
  STROKES: {
    k: { name: 'K', kind: 'curve', dir: 'fwd', bulge: 'up', fam: 'arch', look: 'archS', p: [0, 0, 0.35, -0.2, 0.95, -0.2, 1.02, 0.04] },
    g: { name: 'G', kind: 'curve', dir: 'fwd', bulge: 'up', fam: 'arch', look: 'archL', p: [0, 0.03, 0.6, -0.33, 1.85, -0.33, 2.13, 0.06] },
    r: { name: 'R', kind: 'curve', dir: 'fwd', bulge: 'down', fam: 'bowl', look: 'bowlS', p: [0, -0.06, 0.02, 0.14, 0.55, 0.14, 1.03, -0.04] },
    l: { name: 'L', kind: 'curve', dir: 'fwd', bulge: 'down', fam: 'bowl', look: 'bowlL', p: [0, -0.08, 0.05, 0.24, 1.2, 0.22, 2.1, -0.08] },
    n: { name: 'N', kind: 'line', dir: 'fwd', fam: 'flat', look: 'flatS', p: [0, 0.02, 0.72, 0] },
    m: { name: 'M', kind: 'line', dir: 'fwd', fam: 'flat', look: 'flatL', p: [0, 0.01, 1.73, 0] },
    t: { name: 'T', kind: 'line', dir: 'up', fam: 'up', look: 'upS', p: [0, 0, 0.49, -0.37] },
    d: { name: 'D', kind: 'line', dir: 'up', fam: 'up', look: 'upL', p: [0, 0, 1.36, -1.03] },
    h: { name: 'H', kind: 'dot', look: 'dot', p: [0, 0] },
    th: { name: 'Th', kind: 'curve', dir: 'up', bulge: 'up', fam: 'th', look: 'thUp', p: [0, 0, 0.08, -0.3, 0.35, -0.45, 0.7, -0.45] },
    p: { name: 'P', kind: 'curve', dir: 'down', bulge: 'left', fam: 'dl', look: 'dlS', p: [0.62, 0, 0.32, 0.06, -0.02, 0.42, 0.02, 0.8] },
    b: { name: 'B', kind: 'curve', dir: 'down', bulge: 'left', fam: 'dl', look: 'dlL', p: [1.36, 0, 0.75, 0.12, -0.02, 0.7, 0.03, 1.36] },
    f: { name: 'F', kind: 'curve', dir: 'down', bulge: 'right', fam: 'dr', look: 'drS', p: [0.42, 0, 0.62, 0.22, 0.42, 0.62, 0, 0.84] },
    v: { name: 'V', kind: 'curve', dir: 'down', bulge: 'right', fam: 'dr', look: 'drL', p: [0.8, 0, 1.08, 0.38, 0.7, 1.12, 0, 1.54] },
    ch: { name: 'Ch', kind: 'line', dir: 'down', fam: 'dn', look: 'dnM', p: [0.36, 0, 0, 0.84] },
    j: { name: 'J', kind: 'line', dir: 'down', fam: 'dn', look: 'dnL', p: [0.88, 0, 0, 1.78] },
    sh: { name: 'Sh', kind: 'line', dir: 'down', fam: 'dn', look: 'tick', p: [0.22, 0, 0, 0.49] },
    // The two vowel circles: rx, ry in units, tilt in degrees. The book gives no direction for a
    // circle written alone, so the game accepts either way round.
    cL: { name: 'A', kind: 'circle', look: 'cirL', rx: 0.3, ry: 0.2, tilt: -15 },
    cS: { name: 'E', kind: 'circle', look: 'cirS', rx: 0.11, ry: 0.075, tilt: -15 },
  },
  // The six vowels of lesson 1 (two groups): the circle, a mark beneath it (none, dot, dash), the
  // sign the book prints and its example word (English, as in the book).
  VOWELS: {
    a1: { form: 'cL', mark: '', sign: 'ă', word: 'mat' },
    a2: { form: 'cL', mark: 'dot', sign: 'ä', word: 'calm' },
    a3: { form: 'cL', mark: 'dash', sign: 'ā', word: 'gate' },
    e1: { form: 'cS', mark: '', sign: 'ĭ', word: 'knit' },
    e2: { form: 'cS', mark: 'dot', sign: 'ĕ', word: 'net' },
    e3: { form: 'cS', mark: 'dash', sign: 'ē', word: 'neat' },
  },
  // The word-signs of lesson 1 (par. 10): the word(s) and the form that writes them.
  BRIEFS: {
    can: { words: 'can', form: 'k' }, go: { words: 'go, good', form: 'g' }, are: { words: 'are, our', form: 'r' },
    will: { words: 'well, will', form: 'l' }, in: { words: 'in, not', form: 'n' }, am: { words: 'am, more', form: 'm' },
    at: { words: 'at, it', form: 't' }, would: { words: 'would', form: 'd' }, he: { words: 'he', form: 'cS' },
    i: { words: 'I', form: 'cL' }, a: { words: 'a, an', form: 'h' }, the: { words: 'the', form: 'th' },
  },
  // The game's lessons, in the book's order (it says to learn the alphabet "in sections, as given
  // in these lessons"). Items: a stroke id, v:<vowel> or w:<word-sign>.
  UNITS: [
    { id: 'l1a', book: 1, items: ['k', 'g', 'r', 'l'] },
    { id: 'l1b', book: 1, items: ['n', 'm', 't', 'd', 'h'] },
    { id: 'l1v', book: 1, items: ['v:a1', 'v:a2', 'v:a3', 'v:e1', 'v:e2', 'v:e3'] },
    { id: 'l1w', book: 1, items: ['w:can', 'w:go', 'w:are', 'w:will', 'w:in', 'w:am', 'w:at', 'w:would', 'w:he', 'w:i', 'w:a', 'w:the'] },
    { id: 'l2a', book: 2, items: ['p', 'b', 'f', 'v'] },
    { id: 'l2b', book: 2, items: ['ch', 'j', 'sh'] },
  ],
};
