// The square of the White (white = true) or Black king, -1 when there is none.
export function kingSq(b, white) {
  return b.indexOf(white ? 'K' : 'k');
}
