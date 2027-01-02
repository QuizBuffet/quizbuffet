// Where a piece in the middle of the little 5 by 5 board can go: { go: [cells], take: [cells] },
// a cell being row * 5 + column from the top left. The pawn starts one row lower, so its
// two-square first step fits; the squares it takes on are marked apart.
const ROOK = [[0, 1], [0, -1], [1, 0], [-1, 0]], BISHOP = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const KNIGHT = [[1, 2], [1, -2], [-1, 2], [-1, -2], [2, 1], [2, -1], [-2, 1], [-2, -1]];
const STEPS = { r: ROOK, b: BISHOP, q: [...ROOK, ...BISHOP], k: [...ROOK, ...BISHOP], n: KNIGHT };

export function reachOf(p) {
  if (p === 'p') return { at: 17, go: [12, 7], take: [11, 13] };
  const far = 'rbq'.includes(p) ? 2 : 1;
  const go = STEPS[p].flatMap(([r, c]) => Array.from({ length: far }, (_, i) => (2 + r * (i + 1)) * 5 + 2 + c * (i + 1)));
  return { at: 12, go, take: [] };
}
