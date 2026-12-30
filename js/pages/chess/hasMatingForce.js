// Whether a side (white = true) still has enough to give mate: any pawn, rook or queen, or two
// or more minor pieces. A lone king, king and bishop, or king and knight cannot mate.
export function hasMatingForce(b, white) {
  let minors = 0;
  for (const p of b) {
    if (p === '' || (p === p.toUpperCase()) !== white) continue;
    const k = p.toLowerCase();
    if (k === 'p' || k === 'r' || k === 'q') return true;
    if (k === 'b' || k === 'n') minors += 1;
  }
  return minors >= 2;
}
