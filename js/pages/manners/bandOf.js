// Which line the score card says: 3 all right, 2 from 80%, 1 from half, 0 below.
export function bandOf(score, total) {
  if (score >= total) return 3;
  if (score >= total * 0.8) return 2;
  return score >= total * 0.5 ? 1 : 0;
}
