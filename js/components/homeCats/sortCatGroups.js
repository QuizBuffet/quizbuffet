// Puts the numbered categories first (lowest number first), then the rest. Equal numbers, and
// every category without a number, keep their default relative order. groups: [[cat, items], ...].
export function sortCatGroups(groups, order) {
  const big = Number.MAX_SAFE_INTEGER;
  return groups
    .map((g, i) => ({ g, i, n: order[g[0]] || big }))
    .sort((a, b) => a.n - b.n || a.i - b.i)
    .map(x => x.g);
}
