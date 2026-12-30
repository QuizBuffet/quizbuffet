// Every move of the side to move that obeys how its pieces move, before the own-king check test
// (legalMoves does that). A move is { from, to, promo, flag }: promo a lower-case piece letter
// ('q', 'r', 'b', 'n') or ''; flag 'double' (pawn two squares), 'ep' (en passant capture),
// 'castle' or ''. Castling is generated here with all its rules but the landing square.
import { attacked } from './attacked.js';
import { isWhite } from './isWhite.js';

const KN = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
const KG = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const SLIDE = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
SLIDE.q = [...SLIDE.b, ...SLIDE.r];
const PROMOS = ['q', 'r', 'b', 'n'];

function pawnMoves(pos, sq, white, out) {
  const b = pos.b, f = sq & 7, r = sq >> 3, dir = white ? 1 : -1;
  const last = white ? 7 : 0, start = white ? 1 : 6;
  const push = (to, flag) => {
    if ((to >> 3) === last) for (const p of PROMOS) out.push({ from: sq, to, promo: p, flag });
    else out.push({ from: sq, to, promo: '', flag });
  };
  const one = sq + 8 * dir;
  if (b[one] === '') {
    push(one, '');
    if (r === start && b[one + 8 * dir] === '') out.push({ from: sq, to: one + 8 * dir, promo: '', flag: 'double' });
  }
  for (const df of [-1, 1]) {
    if (f + df < 0 || f + df > 7) continue;
    const to = one + df;
    if (b[to] !== '' && isWhite(b[to]) !== white) push(to, '');
    else if (to === pos.ep) out.push({ from: sq, to, promo: '', flag: 'ep' });
  }
}

function stepMoves(b, sq, white, steps, out) {
  const f = sq & 7, r = sq >> 3;
  for (const [df, dr] of steps) {
    const nf = f + df, nr = r + dr;
    if (nf < 0 || nf > 7 || nr < 0 || nr > 7) continue;
    const to = nr * 8 + nf;
    if (b[to] === '' || isWhite(b[to]) !== white) out.push({ from: sq, to, promo: '', flag: '' });
  }
}

function slideMoves(b, sq, white, dirs, out) {
  const f = sq & 7, r = sq >> 3;
  for (const [df, dr] of dirs) {
    for (let i = 1; ; i++) {
      const nf = f + df * i, nr = r + dr * i;
      if (nf < 0 || nf > 7 || nr < 0 || nr > 7) break;
      const to = nr * 8 + nf;
      if (b[to] === '') { out.push({ from: sq, to, promo: '', flag: '' }); continue; }
      if (isWhite(b[to]) !== white) out.push({ from: sq, to, promo: '', flag: '' });
      break;
    }
  }
}

function castleMoves(pos, white, out) {
  const b = pos.b, home = white ? 4 : 60, K = white ? 'K' : 'k', R = white ? 'R' : 'r';
  if (b[home] !== K || attacked(b, home, !white)) return;
  const sides = [[white ? 'K' : 'k', 7, [5, 6], [5]], [white ? 'Q' : 'q', 0, [3, 2, 1], [3]]];
  for (const [right, rook, empty, pass] of sides) {
    const base = white ? 0 : 56;
    if (!pos.castle.includes(right) || b[base + rook] !== R) continue;
    if (empty.some(s => b[base + s] !== '')) continue;
    if (pass.some(s => attacked(b, base + s, !white))) continue;
    out.push({ from: home, to: home + (rook === 7 ? 2 : -2), promo: '', flag: 'castle' });
  }
}

export function pseudoMoves(pos) {
  const white = pos.turn === 'w', out = [];
  for (let sq = 0; sq < 64; sq++) {
    const p = pos.b[sq];
    if (p === '' || isWhite(p) !== white) continue;
    const k = p.toLowerCase();
    if (k === 'p') pawnMoves(pos, sq, white, out);
    else if (k === 'n') stepMoves(pos.b, sq, white, KN, out);
    else if (k === 'k') stepMoves(pos.b, sq, white, KG, out);
    else slideMoves(pos.b, sq, white, SLIDE[k], out);
  }
  castleMoves(pos, white, out);
  return out;
}
