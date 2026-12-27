// The up-to-three characters a run was slowest on: typed at least SLOW_MIN times, and on
// average at least SLOW_BY slower than the run's average time per character (from run.slow,
// filled by typeChar.js). Slowest first; an empty list when no character stands out.
const SLOW_MIN = 3;
const SLOW_BY = 1.2;
const SLOW_MAX = 3;

export function slowKeys(run) {
  const rows = Object.entries(run.slow || {});
  const ms = rows.reduce((sum, [, c]) => sum + c[0], 0);
  const n = rows.reduce((sum, [, c]) => sum + c[1], 0);
  if (!n || !ms) return [];
  const avg = ms / n;
  return rows.filter(([, c]) => c[1] >= SLOW_MIN && c[0] / c[1] >= avg * SLOW_BY)
    .sort((a, b) => b[1][0] / b[1][1] - a[1][0] / a[1][1])
    .slice(0, SLOW_MAX).map(([ch]) => ch);
}
