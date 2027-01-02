// The rest of the book's first chapter (examples 8 to 21, see js/data/chess.js): kind 'find', the
// player (always White) finds the book's moves one by one while the computer plays the book's
// answers. fen is the book's diagram (the openings start from the first move; 11 and 21 have Black
// to move first), line the book's moves converted by us to coordinates, more our own moves after
// them to finish the idea, learn one reason per White move, mate: true when the line ends in mate.
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export const CHESS_MORE = [
  { id: 8, ex: 8, part: 2, fen: '8/6p1/3k4/8/3K1PP1/8/8/8 w - - 0 1',
    line: 'd4e4 d6e6 f4f5 e6f6 e4f4 g7g6 g4g5 f6f7 f5f6 f7e6 f4e4 e6f7 e4e5 f7f8 f6f7 f8f7 e5d6 f7f8 d6e6 f8g7 e6e7 g7g8 e7f6 g8h7 f6f7 h7h8 f7g6 h8g8 g6h6 g8h8 g5g6 h8g8 g6g7 g8f7 h6h7',
    more: 'f7e7 g7g8q', learn: 'a b c b d e e f g g g g g h i j j k l' },
  { id: 9, ex: 9, part: 2, fen: '8/6pp/3k4/8/3K1PPP/8/8/8 w - - 0 1',
    line: 'f4f5 d6e7 d4e5 e7f7 g4g5 f7e7 h4h5', more: 'e7f7 g5g6 h7g6 h5g6 f7f8 e5e6', learn: 'a b c c d e f' },
  { id: 10, ex: 10, part: 2, fen: '8/p6p/4k3/8/4K3/8/P5PP/8 w - - 0 1',
    line: 'g2g4 a7a5 a2a4 e6f6 h2h4 f6e6 g4g5 e6f7 e4f5 f7g7 h4h5 g7f7 f5e5', more: 'f7e7 e5d5 e7f7 d5c5 f7g7 c5b5 g7f7 b5a5', learn: 'a b c c d c e e e e f' },
  { id: 11, ex: 11, part: 3, mate: true, fen: '5rk1/1b3p1p/ppq3p1/2p5/8/1P1P1R1Q/PBP3PP/7K b - - 0 1',
    line: 'f8e8 h3h7 g8h7 f3h3 h7g8 h3h8', learn: 'a b c' },
  { id: 12, ex: 12, part: 3, fen: '5rk1/1bq1bp1p/p1n3p1/1p6/3N4/1P1PR2Q/PBP3PP/7K w - - 0 1',
    line: 'd4c6 e7g5 c6e7 c7e7 e3e7 g5e7 h3d7', learn: 'a b c d' },
  { id: 13, ex: 13, part: 3, mate: true, fen: '2q2rk1/1b3ppp/pp6/2p5/2P1N3/PP1Q4/1B3PPP/6K1 w - - 0 1',
    line: 'e4f6 g7f6 d3g3 g8h8 b2f6', learn: 'a b c' },
  { id: 14, ex: 14, part: 3, mate: true, fen: '2q1rrk1/1bpn1ppp/pp1p4/1B6/4N3/1P1QR3/PBP2PPP/6K1 w - - 0 1',
    line: 'b5d7 c8d7 e4f6 g7f6 e3g3 g8h8 b2f6', learn: 'a b c d' },
  { id: 15, ex: 15, part: 3, fen: 'r3qrk1/1pp2ppp/p1np4/3Q4/8/P2B1N2/1PP2PPP/3R2K1 w - - 0 1',
    line: 'd3h7 g8h7 d5h5 h7g8 f3g5', more: 'e8e4 g5e4', learn: 'a b c d' },
  { id: 16, ex: 16, part: 3, mate: true, fen: '2nb1rk1/1pqrnppp/p2p4/2pQ1N2/6P1/1P1B1N1P/P3RP2/3R2K1 w - - 0 1',
    line: 'f5e7 d8e7 e2e7 c8e7 d3h7 g8h7 d5h5 h7g8 f3g5 f8c8 h5h7 g8f8 h7h8 e7g8 g5h7 f8e7 d1e1 e7d8 h8g8', learn: 'a b c d e f f f g h' },
  { id: 17, ex: 17, part: 4, fen: START,
    line: 'e2e4 e7e5 g1f3 b8c6 b1c3 g8f6 f1b5 f8b4 e1g1 e8g8 d2d3 d7d6 c1g5', learn: 'a b c d e f g' },
  { id: 18, ex: 18, part: 4, fen: START,
    line: 'e2e4 e7e5 g1f3 d7d6 d2d4 b8d7 f1c4 h7h6 b1c3 g8f6 c1e3 f8e7 d1e2 c7c6 a1d1 d8c7 e1g1', learn: 'a b c d e e f g h' },
  { id: 19, ex: 19, part: 4, fen: START,
    line: 'e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 d8f6 f3b3 b7b6 b1c3 c7c6 c3d5', learn: 'a b c d e f g h i' },
  { id: 20, ex: 20, part: 5, mate: true, fen: 'r2qkbnr/ppp2pp1/2np3p/4p3/2BPP1b1/2N2N2/PPP2PPP/R1BQK2R w KQkq - 0 1',
    line: 'd4e5 c6e5 f3e5 g4d1 c4f7 e8e7 c3d5', learn: 'a b c d' },
  { id: 21, ex: 21, part: 5, fen: 'rn1qkbnr/ppp1pppp/8/8/2B3b1/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 0 1',
    line: 'g8f6 c4f7 e8f7 f3e5 f7e8 e5g4', learn: 'a b c' },
].map(l => ({ kind: 'find', ...l }));
