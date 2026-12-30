// Mean darkness of the cols x rows cells of the square from a to b (shares of the side) in an
// n x n darkness map, row by row: [row][col].
export function cellMeans(dark, n, a, b, cols, rows) {
  const out = [];
  const x0 = Math.round(a * n); const span = Math.round((b - a) * n);
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      let s = 0; let k = 0;
      for (let y = x0 + Math.floor((r * span) / rows); y < x0 + Math.floor(((r + 1) * span) / rows); y++) {
        for (let x = x0 + Math.floor((c * span) / cols); x < x0 + Math.floor(((c + 1) * span) / cols); x++) { s += dark[y * n + x]; k += 1; }
      }
      row.push(k ? s / k : 0);
    }
    out.push(row);
  }
  return out;
}
