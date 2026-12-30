// A rough score of a king and pawn ending for Black (higher is better for Black), used to choose
// among moves the short search cannot tell apart: Black's king near White's most advanced pawn's
// queening square, White's pawns held back.
export function pawnRace(b) {
  const bk = b.indexOf('k');
  let score = 0, front = -1;
  b.forEach((p, sq) => { if (p === 'P') { score -= (sq >> 3) * 2; if (front < 0 || (sq >> 3) > (front >> 3)) front = sq; } });
  if (front >= 0) {
    const q = 56 + (front & 7);
    score -= Math.max(Math.abs((bk & 7) - (q & 7)), Math.abs((bk >> 3) - (q >> 3))) * 3;
    score -= Math.max(Math.abs((bk & 7) - (front & 7)), Math.abs((bk >> 3) - (front >> 3)));
  }
  return score;
}
