// Right answers in a daily run (res holds 1 for right, 0 for missed, in question order).
export function dailyScore(run) {
  return run.res.reduce((a, b) => a + b, 0);
}
