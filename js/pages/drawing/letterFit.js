// Where to draw a letter so its real outline fills the measured box of Exercise V (the corner
// ticks, from 18% to 82% of the side): font and baseline for a canvas of the given side.
export const LETTER_FONT = "700 100px 'Libre Baskerville', Georgia, serif";

export function letterFit(g, letter, side) {
  g.font = LETTER_FONT;
  const m = g.measureText(letter);
  const L = m.actualBoundingBoxLeft; const R = m.actualBoundingBoxRight;
  const A = m.actualBoundingBoxAscent; const D = m.actualBoundingBoxDescent;
  const k = Math.min((0.64 * side) / (L + R), (0.64 * side) / (A + D));
  return { font: `700 ${Math.round(100 * k * 10) / 10}px 'Libre Baskerville', Georgia, serif`, x: side / 2 - ((R - L) * k) / 2, y: side / 2 + ((A - D) * k) / 2 };
}
