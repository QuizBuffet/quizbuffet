// The drawing and cursive game (/skills/drawing/, see "Drawing and cursive" in CLAUDE.md): rules
// and the lesson order. Two books, both public domain in the United States:
//   the Spencerian Key to Practical Penmanship (H. C. and P. R. Spencer, 1866): the slant, the
//   eight principles and the small letters in the Key's six groups (its "Classification");
//   John Ruskin, The Elements of Drawing (1857): exercises I, II, V and X scored on screen,
//   VI and VIII as "go draw this" prompts.
// The letter shapes are in js/data/spencerGlyphs.js.
export const DR = {
  PATH: '/skills/drawing/',
  SPENCER: 'https://archive.org/details/cu31924029485467',
  RUSKIN: 'https://archive.org/details/elementsofdrawin00ruskrich',
  SLANT: 52, // degrees from the ruled line, the regular slant of every letter (the Key)
  PASS: 60, // a trace or exercise scoring this or more counts as done
  GREAT: 85,
  // Cursive lessons: the principles, then the Key's six groups of small letters, in its order.
  LESSONS: [
    { id: 'strokes', items: ['p1', 'p2', 'p3', 'p4'] },
    { id: 'capitals', items: ['p5', 'p6', 'p7', 'p8'] },
    { id: 'g1', items: ['i', 'u', 'w'] },
    { id: 'g2', items: ['n', 'm', 'x', 'v'] },
    { id: 'g3', items: ['o', 'a', 'e', 'c'] },
    { id: 'g4', items: ['r', 's'] },
    { id: 'g5', items: ['t', 'd', 'p', 'q'] },
    { id: 'g6', items: ['h', 'k', 'l', 'b', 'j', 'y', 'g', 'z', 'f'] },
  ],
  // Trace score: a guide point counts as covered when ink comes within TOL spaces of it
  // (at least TOL_PX pixels); see js/pages/drawing/traceScore.js.
  TOL: 0.24,
  TOL_PX: 14,
  // Ruskin's exercises. kind: tone (I), outline (II), letter (V), bands (X), prompt (VI, VIII).
  EXERCISES: [
    { id: 'ex1', n: 'I', kind: 'tone' },
    { id: 'ex2', n: 'II', kind: 'outline', shapes: ['leaf', 'wave', 'bud'] },
    { id: 'ex5', n: 'V', kind: 'letter', letters: ['A', 'B', 'C'] },
    { id: 'ex10', n: 'X', kind: 'bands' },
    { id: 'ex6', n: 'VI', kind: 'prompt' },
    { id: 'ex8', n: 'VIII', kind: 'prompt' },
  ],
  // pen widths as a share of the drawing square: a fine pen for hatching, a soft pencil for tone
  PEN: { tone: 0.006, outline: 0.008, letter: 0.045, bands: 0.03, trace: 0.012 },
  INK: { tone: 0.38, outline: 1, letter: 0.55, bands: 0.22, trace: 1 },
  GRID: 8, // tone is measured in GRID x GRID cells
};
