// The letters and digits of a term, in order (spaces, dots, dashes and other symbols left out):
// these become the tiles; everything else stays fixed in its slot.
export function termLetters(term) {
  return [...String(term)].filter(ch => /[\p{L}\p{N}]/u.test(ch));
}
