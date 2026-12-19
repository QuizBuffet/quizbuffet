// count questions from pool, at random, skipping any already picked (Math.random: the teacher's
// pick; the link then fixes the order for every student).
export function pickRandom(pool, count, isPicked) {
  const free = pool.filter(q => !isPicked(q));
  for (let i = free.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [free[i], free[j]] = [free[j], free[i]];
  }
  return free.slice(0, Math.max(0, count));
}
