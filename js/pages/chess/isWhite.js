// True for a White piece letter (upper case), false for Black or an empty square.
export function isWhite(p) {
  return p !== '' && p === p.toUpperCase();
}
