import { CHESS_MORE } from './chessMore.js';

// Chess lessons (/skills/chess/, see "Chess lessons" in CLAUDE.md): the positions of the first
// chapter of Capablanca's Chess Fundamentals (1921, public domain in the US), in the book's order.
// fen is the book's diagram, White to move. kind: 'mate' (the player, White, gives checkmate),
// 'queen' (the player, White, makes a queen Black cannot take at once) or 'hold' (the player is
// Black and keeps White from making a queen for HOLD White moves). best is the fewest moves with
// best play on both sides (mates from an endgame table, queens from a full search) and line is the
// book's own moves, both converted by us to coordinates. scripts/check-chess.mjs proves every one
// of these facts. learn: the guided run, one letter per player move naming its reason
// (ch.gd.l<id>.<letter>); more: our own moves after the book's, to finish it. Lessons 8 to 21 (kind
// 'find', the book's moves only) are in chessMore.js. part: the group on the lessons page. The build checks the positions, lines and reasons; never type a number unchecked.
export const CHESS = {
  PATH: '/skills/chess/',
  SOURCE: 'https://www.gutenberg.org/ebooks/33870',
  HOLD: 20,
  DELAY_MS: 450,
  GUIDE_MS: 900,
  CROSS_MS: 2600,
  LESSONS: [
    { id: 1, ex: 1, kind: 'mate', best: 9, fen: '7k/8/8/8/8/8/8/R6K w - - 0 1',
      line: 'a1a7 h8g8 h1g2 g8f8 g2f3 f8e8 f3e4 e8d8 e4d5 d8c8 d5d6 c8b8 a7c7 b8a8 d6c6 a8b8 c6b6 b8a8 c7c8',
      learn: 'a b b b b f c d g e' },
    { id: 2, ex: 2, kind: 'mate', best: 14, fen: '8/8/8/4k3/8/8/8/4K2R w - - 0 1',
      line: 'e1e2 e5d5 e2e3 d5c4 h1h5 c4c3 h5h4 c3c2 h4c4 c2b3 e3d3 b3b2 c4b4 b2a3 d3c3 a3a2 b4a4 a2b1 a4a8 b1c1 a8a1',
      learn: 'a a b b c d c d c e f' },
    { id: 3, ex: 3, kind: 'mate', best: 13, fen: '7k/8/8/8/8/8/8/2B1KB2 w - - 0 1',
      line: 'f1d3 h8g7 c1g5 g7f7 d3f5 f7g7 e1f2 g7f7 f2g3 f7g7 g3h4 g7f7 h4h5 f7g7 f5g6 g7g8 h5h6 g8f8 g6h5 f8g8 g5e7 g8h8 h5g4 h8g8 g4e6 g8h8 e7f6',
      learn: 'a a a b b b b c d e e f g h' },
    { id: 4, ex: 4, kind: 'mate', best: 7, fen: '8/8/8/4k3/8/8/8/4K2Q w - - 0 1',
      line: 'h1c6 e5d4 e1d2 d4e5 d2e3 e5f5 c6d6 f5g5 d6e6 g5h4 e6g6 h4h3 e3f3 h3h2 g6g2',
      learn: 'a b b c c c d e' },
    { id: 5, ex: 5, kind: 'hold', fen: '8/8/8/8/4k3/8/3KP3/8 w - - 0 1',
      line: 'e2e3 e4e5 d2d3 e5d5 e3e4 d5e5 d3e3 e5e6 e3f4 e6f6 e4e5 f6e6 f4e4 e6e7 e4d5 e7d7 e5e6 d7e7 d5e5 e7e8 e5d6 e8d8',
      learn: 'a b a c b a c b a c b' },
    { id: 6, ex: 6, kind: 'queen', best: 12, fen: '8/8/5k2/8/5K2/8/4P3/8 w - - 0 1',
      line: 'f4e4 f6e6 e2e3 e6f6 e4d5 f6e7 d5e5 e7d7 e5f6 d7e8 e3e4 e8d7 e4e5 d7e8 f6e6 e8f8 e6d7',
      more: 'f8f7 e5e6 f7f8 e6e7 f8f7 e7e8q',
      learn: 'a b c c c d d e f g g g' },
    { id: 7, ex: 7, kind: 'queen', best: 6, fen: '5k2/6p1/4K1P1/5P2/8/8/8/8 w - - 0 1',
      line: 'e6d7 f8g8 d7e7 g8h8 f5f6 g7f6 e7f7 f6f5 g6g7 h8h7 g7g8q h7h6 g8g6',
      learn: 'a a b c d d e' },
  ].map(l => ({ ...l, part: l.kind === 'mate' ? 1 : 2 })).concat(CHESS_MORE),
};
