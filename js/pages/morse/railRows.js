// How many letters of a word of length n sit on each of k zigzag rails (the rail fence helper).
export function railRows(n, k) {
  const rows = Array(k).fill(0);
  let r = 0, d = 1;
  for (let i = 0; i < n; i++) {
    rows[r] += 1;
    if (k > 1) { if (r === 0) d = 1; else if (r === k - 1) d = -1; r += d; }
  }
  return rows;
}
