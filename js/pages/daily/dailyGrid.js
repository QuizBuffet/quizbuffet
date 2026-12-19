// The result as a row of squares, right (U+25A0 black square) or missed (U+25A1 white square):
// plain geometric characters, not emoji, so they render the same in every app and font.
export function dailyGrid(res) {
  return res.map(r => (r ? '\u25A0' : '\u25A1')).join('');
}
