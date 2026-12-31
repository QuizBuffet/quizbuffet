// Two or three one-digit numbers added (level 1 and the book's first lessons), by the owner's review of
// all 297 of them (2026-12-30): undefined when this is not such a sum, null when no trick is needed
// (it comes to 10 or less), else { key, steps }. In this order:
//   a pair that makes ten goes first; a double or three of a kind is known by heart; the order of the
//   question when every step is easy; an order that ends on easy steps; else the biggest pair, then
//   the last step stops at the ten.
const plus = (a, b) => `${a} + ${b} = ${a + b}`;
// an easy second step: past ten already, a double, one apart (5 + 6, 7 + 6), or 9 + 1 and 9 + 2
const easy = (s, c) => s + c <= 10 || s > 10 || Math.abs(s - c) < 2 || (s === 9 && c === 2);

export function smallPlus(x) {
  if (!/^[1-9](\+[1-9]){1,2}$/.test(x)) return undefined;
  const n = x.split('+').map(Number), sum = n.reduce((a, b) => a + b, 0);
  if (n.length === 2) return n[0] === n[1] && sum > 10 ? { key: 'known', steps: [`Double ${n[0]} is ${sum}`] } : undefined;
  if (sum <= 10) return null;
  if (n[0] === n[1] && n[1] === n[2]) return { key: 'known', steps: [`Three ${n[0]}s are ${sum}`] };
  const [a, b, c] = n;
  // the three ways to start, the question's own first, then the bigger pairs
  const ways = [[a, b, c], [a, c, b], [b, c, a]];
  const ten = ways.find(([p, q]) => p + q === 10);
  if (ten) return { key: 'ten', steps: [plus(ten[0], ten[1]), plus(10, ten[2])] };
  if (easy(a + b, c)) return { key: 'steps', steps: [plus(a, b), plus(a + b, c)] };
  const twins = ways.find(([p, q, r]) => p === q && easy(p + q, r));
  if (twins) { const [p, , r] = twins; return { key: 'known', steps: [p > 5 ? `Double ${p} is ${2 * p}` : plus(p, p), plus(2 * p, r)] }; }
  const others = ways.slice(1).sort((v, w) => w[0] + w[1] - v[0] - v[1]);
  const way = others.find(([p, q, r]) => p + q === r) || others.find(([p, q, r]) => easy(p + q, r));
  if (way) return { key: 'order', steps: [plus(way[0], way[1]), plus(way[0] + way[1], way[2])] };
  const [p, q, r] = ways.sort((v, w) => w[0] + w[1] - v[0] - v[1])[0], s = p + q;
  return { key: 'ten', steps: [plus(p, q), plus(s, 10 - s), plus(10, r - 10 + s)] };
}
