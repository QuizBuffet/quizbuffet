// Puts a daily in a gentle order, easy first and hard last (stable, so ties keep the seeded order).
const RANK = { easy: 0, medium: 1, 'medium-hard': 2, hard: 3 };

export function byDifficulty(list) {
  return list.map((q, i) => [q, i])
    .sort((a, b) => (RANK[a[0].difficulty] ?? 1) - (RANK[b[0].difficulty] ?? 1) || a[1] - b[1])
    .map(([q]) => q);
}
