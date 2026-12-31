// a / b on one line of a longer trick, broken down when it is past the 144 / 12 table:
// "240 ÷ 8 = 30 and 24 ÷ 8 = 3, so 264 ÷ 8 = 33"; by 60 drop the zeros, by 16 or 24 halve both.
const D = '\u00f7';

export function divLine(a, b) {
  const q = a / b, o = q % 10, d = (x, y) => `${x} ${D} ${y} = ${x / y}`, end = d(a, b);
  if ((q <= 12 && b <= 12) || b === 10 || b === 100 || b === 1) return end;
  if (b % 10 === 0 && a % 10 === 0) return `${d(a / 10, b / 10)}, so ${end}`;
  if (q > 12 && o) return `${d(b * (q - o), b)} and ${d(b * o, b)}, so ${end}`;
  if (q > 12) return `${d(a / 10, b)}, so ${end}`;
  return b % 2 ? end : `half of ${a} is ${a / 2} and ${d(a / 2, b / 2)}, so ${end}`;
}
