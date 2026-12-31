// Cuts a run of levels [a, b] into at most ten parts for the older-levels row (owner 2026-12-30:
// the list must never make the page longer): ten levels or fewer stay single levels; more are
// grouped into ranges of 10, 100, 1,000 ... (the smallest size that gives ten groups or fewer),
// cut at round numbers (1-10, 11-20). Returns [{ a, b }] from the highest part down; a part with
// a === b is one level.
export function levelParts(a, b) {
  const count = b - a + 1;
  if (count <= 0) return [];
  const out = [];
  if (count <= 10) { for (let n = b; n >= a; n -= 1) out.push({ a: n, b: n }); return out; }
  let g = 10;
  while (Math.ceil(count / g) > 10) g *= 10;
  for (let from = a; from <= b;) {
    const to = Math.min(b, Math.ceil(from / g) * g);
    out.unshift({ a: from, b: to });
    from = to + 1;
  }
  return out;
}
