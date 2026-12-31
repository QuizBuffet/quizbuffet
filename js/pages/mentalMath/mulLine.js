// a x b on one line of a longer trick, broken down when it is past the 12 x 12 table:
// "7 × 40 = 280 and 7 × 4 = 28, so 7 × 44 = 308".
const X = '\u00d7';

export function mulLine(a, b) {
  const [n, m] = a % 10 && a > b ? [b, a] : b % 10 ? [a, b] : [b, a], o = m % 10, end = `${a} ${X} ${b} = ${a * b}`;
  if (Math.max(a, b) <= 12 || !o || m <= 12 || n === 1 || n === 100) return end;
  return `${n} ${X} ${m - o} = ${n * (m - o)} and ${n} ${X} ${o} = ${n * o}, so ${end}`;
}
