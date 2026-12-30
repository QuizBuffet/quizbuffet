// A fresh number series (six numbers, then "what comes next?") at level 1 to 4, in the patterns of
// the Army's test 6: counting up or down, doubling, two rows taking turns, growing steps, sums of
// the two before. Every row is checked: whole numbers 0 to 999, the answer computed by the rule.
const int = (rand, a, b) => a + Math.floor(rand() * (b - a + 1));

const RULES = [
  [r => { const k = int(r, 2, 9), s = int(r, 1, 20); return i => s + k * i; },
    r => { const k = int(r, 2, 9), s = int(r, 60, 99); return i => s - k * i; }],
  [r => { const s = int(r, 1, 5), k = int(r, 2, 3); return i => s * k ** i; },
    r => { const a = int(r, 1, 9), c = int(r, 10, 30); return i => (i % 2 ? c : a + i / 2); },
    r => { const s = int(r, 1, 9), t = int(r, 10, 20), k = int(r, 2, 5); return i => (i % 2 ? t + k * (i - 1) / 2 : s + i / 2); }],
  [r => { const s = int(r, 1, 10), d = int(r, 1, 3); return i => s + d * i * (i + 1) / 2; },
    r => { const a = int(r, 1, 9), b = int(r, 40, 60), k = int(r, 2, 4); return i => (i % 2 ? b - k * (i - 1) / 2 : a + k * i / 2); },
    r => { const s = int(r, 1, 4); return i => (s + 1) * 2 ** i - 1; }],
  [r => { const s = int(r, 1, 6); return i => (s + i) ** 2; },
    r => { const a = int(r, 1, 5), b = int(r, 1, 5); const f = [a, b]; for (let i = 2; i < 7; i++) f.push(f[i - 1] + f[i - 2]); return i => f[i]; },
    r => { const s = int(r, 20, 40), u = int(r, 5, 9), d = int(r, 2, 4); return i => s + Math.ceil(i / 2) * u - Math.floor(i / 2) * d; },
    r => { const s = int(r, 2, 6); return i => (s + i) * (s + i + 1); }],
];

export function genSeries(lv, rand = Math.random) {
  const list = RULES[Math.min(4, Math.max(1, lv)) - 1];
  for (let tries = 0; tries < 50; tries++) {
    const f = list[Math.floor(rand() * list.length)](rand);
    const all = [0, 1, 2, 3, 4, 5, 6].map(f);
    if (all.every(n => Number.isInteger(n) && n >= 0 && n <= 999) && new Set(all).size > 2) return { row: all.slice(0, 6), ans: all[6], lv };
  }
  return { row: [2, 4, 6, 8, 10, 12], ans: 14, lv };
}
