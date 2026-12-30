// Reads a FEN string into a position: b = 64 squares (index rank * 8 + file, a1 = 0, h8 = 63),
// each '' or a piece letter (upper case White, lower case Black); turn 'w' or 'b'; castle, the
// rights still held ('KQkq' or a part, '' for none); ep, the en passant target square or -1;
// half, the half-move clock (50-move rule); full, the move number. Throws on a malformed string.
export function parseFen(fen) {
  const [rows, turn, castle = '-', ep = '-', half = '0', full = '1'] = String(fen).trim().split(/\s+/);
  const ranks = (rows || '').split('/');
  if (ranks.length !== 8 || !['w', 'b'].includes(turn)) throw new Error(`bad FEN: ${fen}`);
  const b = new Array(64).fill('');
  ranks.forEach((row, i) => {
    let f = 0;
    for (const ch of row) {
      if (/[1-8]/.test(ch)) f += Number(ch);
      else if (/[pnbrqkPNBRQK]/.test(ch)) { if (f > 7) throw new Error(`bad FEN: ${fen}`); b[(7 - i) * 8 + f] = ch; f += 1; }
      else throw new Error(`bad FEN: ${fen}`);
    }
    if (f !== 8) throw new Error(`bad FEN: ${fen}`);
  });
  const epSq = ep === '-' ? -1 : (ep.charCodeAt(0) - 97) + (Number(ep[1]) - 1) * 8;
  return { b, turn, castle: castle === '-' ? '' : castle, ep: epSq, half: Number(half), full: Number(full) };
}
