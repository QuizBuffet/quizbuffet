// Fast checks of the chess lessons, run by every build (scripts/build-chess.mjs) and by
// scripts/check-chess.mjs: the move generator against the standard perft counts, every lesson
// position legal, and every book line legal move by move (the mate lines must end in mate).
// Throws on the first failure.
import { t } from '../../js/i18n/t.js';
import { CHESS } from '../../js/data/chess.js';
import { parseFen } from '../../js/pages/chess/parseFen.js';
import { perft } from '../../js/pages/chess/perft.js';
import { inCheck } from '../../js/pages/chess/inCheck.js';
import { gameState } from '../../js/pages/chess/gameState.js';
import { lineSan } from '../../js/pages/chess/lineSan.js';

// [name, FEN, counts by depth from 1]: the start position and "Kiwipete" (castling, en passant,
// promotions, pins), with the published counts, plus position 3 (en passant and checks).
export const PERFT = [
  ['start', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', [20, 400, 8902, 197281]],
  ['kiwipete', 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', [48, 2039, 97862]],
  ['position 3', '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', [14, 191, 2812, 43238]],
];

export function checkPerft() {
  for (const [name, fen, counts] of PERFT) {
    counts.forEach((want, i) => {
      const got = perft(parseFen(fen), i + 1);
      if (got !== want) throw new Error(`chess perft ${name} depth ${i + 1}: ${got}, expected ${want}`);
    });
  }
}

function checkPosition(l) {
  const pos = parseFen(l.fen);
  const count = p => pos.b.filter(x => x === p).length;
  if (count('K') !== 1 || count('k') !== 1) throw new Error(`chess lesson ${l.id}: one king each`);
  if (pos.b.some((p, sq) => (p === 'P' || p === 'p') && (sq < 8 || sq > 55))) throw new Error(`chess lesson ${l.id}: pawn on the first or last rank`);
  if (count('P') > 8 || count('p') > 8) throw new Error(`chess lesson ${l.id}: too many pawns`);
  if (inCheck(pos, pos.turn !== 'w')) throw new Error(`chess lesson ${l.id}: the side not to move is in check`);
  if (l.kind !== 'find' && (pos.castle || pos.ep >= 0)) throw new Error(`chess lesson ${l.id}: no castling or en passant in the endings`);
  if (gameState(pos)) throw new Error(`chess lesson ${l.id}: the game is already over`);
}

export function checkLessons() {
  const ids = new Set();
  for (const l of CHESS.LESSONS) {
    if (ids.has(l.id)) throw new Error(`chess lesson ${l.id}: id twice`);
    ids.add(l.id);
    if (!['mate', 'queen', 'hold', 'find'].includes(l.kind)) throw new Error(`chess lesson ${l.id}: unknown kind`);
    if (['hold', 'find'].includes(l.kind) === Number.isInteger(l.best)) throw new Error(`chess lesson ${l.id}: best is for mate and queen lessons only`);
    checkPosition(l);
    const { end } = lineSan(l.fen, l.line);
    const guide = `${l.line}${l.more ? ` ${l.more}` : ''}`, moves = guide.split(' ').length, notes = l.learn.split(' ');
    lineSan(l.fen, guide);
    const first = (l.kind === 'hold' ? 'b' : 'w') === parseFen(l.fen).turn;
    const mine = first ? Math.ceil(moves / 2) : Math.floor(moves / 2);
    if (notes.length !== mine) throw new Error(`chess lesson ${l.id}: ${notes.length} reasons for ${mine} moves`);
    for (const k of ['intro', ...notes]) if (t(`ch.gd.l${l.id}.${k}`).startsWith('ch.gd')) throw new Error(`chess lesson ${l.id}: no text for reason ${k}`);
    if (!!(l.kind === 'mate' || l.mate) !== (gameState(end) === 'mate') && l.kind !== 'queen') throw new Error(`chess lesson ${l.id}: the book line must end in mate exactly when the lesson says so`);
  }
}
