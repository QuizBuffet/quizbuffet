// A short key for a position in a search table: the board, the side to move and the en passant
// square (castling never matters in the lesson endings).
export function posKey(pos) {
  return pos.b.map(p => p || '.').join('') + pos.turn + pos.ep;
}
