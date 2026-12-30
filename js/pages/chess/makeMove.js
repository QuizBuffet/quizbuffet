// The position after move m (from pseudoMoves or legalMoves), as a new object; pos is not changed.
// Moves the rook when castling, removes the pawn taken en passant, places the promoted piece,
// updates castling rights, the en passant square, the 50-move clock and the move number.
const RIGHTS = { 0: 'Q', 4: 'KQ', 7: 'K', 56: 'q', 60: 'kq', 63: 'k' };

export function makeMove(pos, m) {
  const b = pos.b.slice(), white = pos.turn === 'w';
  const piece = b[m.from], taken = b[m.to];
  b[m.to] = m.promo ? (white ? m.promo.toUpperCase() : m.promo) : piece;
  b[m.from] = '';
  if (m.flag === 'ep') b[m.to + (white ? -8 : 8)] = '';
  if (m.flag === 'castle') {
    const kingSide = m.to > m.from;
    const rf = kingSide ? m.from + 3 : m.from - 4, rt = kingSide ? m.from + 1 : m.from - 1;
    b[rt] = b[rf]; b[rf] = '';
  }
  let castle = pos.castle;
  for (const sq of [m.from, m.to]) if (RIGHTS[sq]) for (const c of RIGHTS[sq]) castle = castle.replace(c, '');
  const pawn = piece === 'P' || piece === 'p';
  return {
    b, turn: white ? 'b' : 'w', castle,
    ep: m.flag === 'double' ? (m.from + m.to) / 2 : -1,
    half: pawn || taken !== '' || m.flag === 'ep' ? 0 : pos.half + 1,
    full: white ? pos.full : pos.full + 1,
  };
}
