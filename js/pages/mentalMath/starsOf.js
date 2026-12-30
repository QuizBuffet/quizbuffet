// Stars for an endless round by accuracy (owner build notes 2026-12-30): 90% and up three, 60%
// and up two, otherwise one.
export function starsOf(right, total) {
  const acc = total ? right / total : 0;
  return acc >= 0.9 ? 3 : acc >= 0.6 ? 2 : 1;
}
