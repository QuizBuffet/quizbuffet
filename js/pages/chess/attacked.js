// Whether square sq is attacked by the side byWhite on board b (pieces only, whoever is to move).
const KN = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
const KG = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const ROOK = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const BISHOP = [[1, 1], [1, -1], [-1, 1], [-1, -1]];

function at(b, f, r) { return f < 0 || f > 7 || r < 0 || r > 7 ? null : b[r * 8 + f]; }

export function attacked(b, sq, byWhite) {
  const f = sq & 7, r = sq >> 3;
  const P = byWhite ? 'P' : 'p', N = byWhite ? 'N' : 'n', K = byWhite ? 'K' : 'k';
  const B = byWhite ? 'B' : 'b', R = byWhite ? 'R' : 'r', Q = byWhite ? 'Q' : 'q';
  const pr = byWhite ? r - 1 : r + 1;
  if (at(b, f - 1, pr) === P || at(b, f + 1, pr) === P) return true;
  for (const [df, dr] of KN) if (at(b, f + df, r + dr) === N) return true;
  for (const [df, dr] of KG) if (at(b, f + df, r + dr) === K) return true;
  for (const [dirs, a] of [[ROOK, R], [BISHOP, B]]) {
    for (const [df, dr] of dirs) {
      for (let i = 1; ; i++) {
        const p = at(b, f + df * i, r + dr * i);
        if (p === null) break;
        if (p === '') continue;
        if (p === a || p === Q) return true;
        break;
      }
    }
  }
  return false;
}
