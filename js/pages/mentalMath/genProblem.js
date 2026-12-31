// A fresh problem for the challenge and the Daily 10, built from the patterns of Ray's drills
// (owner 2026-12-30: the lessons use the book's own problems; the clock never runs out because it
// builds new ones). rand() is Math.random or a seeded generator. Returns { q, x, u, lv } with the
// answer left to evalExpr(x), like every book problem.
const NOUNS = [['apples', 'apple'], ['pears', 'pear'], ['oranges', 'orange'], ['lemons', 'lemon'], ['marbles', 'marble'], ['cakes', 'cake']];

export function genProblem(lv, rand) {
  const int = (a, b) => a + Math.floor(rand() * (b - a + 1));
  const pick = list => list[Math.floor(rand() * list.length)];
  const kinds = {
    1: [
      () => { const a = int(1, 9), b = int(1, 9); return { q: `${a} and ${b} are how many?`, x: `${a}+${b}` }; },
      () => { const b = int(1, 9), a = b + int(1, 9); return { q: `${b} from ${a} leaves how many?`, x: `${a}-${b}` }; },
    ],
    2: [
      () => { const a = int(11, 89), b = int(2, 9); return { q: `How many are ${a} and ${b}?`, x: `${a}+${b}` }; },
      () => { const a = int(20, 99), b = int(2, 9); return { q: `${a} less ${b} are how many?`, x: `${a}-${b}` }; },
      () => { const a = int(2, 9), b = int(2, 9), c = int(2, 9); return { q: `${a} and ${b} and ${c} are how many?`, x: `${a}+${b}+${c}` }; },
      () => { const a = int(2, 5), b = int(2, 10); return { q: `How many are ${a} times ${b}?`, x: `${a}*${b}` }; },
    ],
    3: [
      () => { const a = int(3, 12), b = int(3, 12); return { q: `How many are ${a} times ${b}?`, x: `${a}*${b}` }; },
      () => { const b = int(2, 9), n = int(2, 9); return { q: `How many times is ${b} contained in ${b * n}?`, x: `${b * n}/${b}` }; },
      () => { const a = int(5, 9), b = int(1, a - 1), c = int(2, 9), d = int(1, 9); return { q: `${a} - ${b} + ${c} - ${d} = ?`, x: `${a}-${b}+${c}-${d}`, ok: a - b + c - d >= 0 }; },
      () => { const c = int(2, 9), y = int(2, 9); return { q: `If 1 yard of ribbon cost ${c} cents, what will ${y} yards cost?`, x: `${c}*${y}`, u: 'cents' }; },
    ],
    4: [
      () => { const b = int(6, 12), n = int(6, 12); return { q: `How many times is ${b} contained in ${b * n}?`, x: `${b * n}/${b}` }; },
      () => { const a = int(21, 79), b = int(12, 19); return { q: `How many are ${a} and ${b}?`, x: `${a}+${b}` }; },
      () => { const b = int(13, 39), a = b + int(12, 59); return { q: `${a} less ${b} are how many?`, x: `${a}-${b}` }; },
      () => { const [pl] = pick(NOUNS), c = int(2, 9), n = int(3, 12); return { q: `At ${c} cents each, how many ${pl} can you buy for ${c * n} cents?`, x: `${c * n}/${c}`, u: pl }; },
      () => { const a = int(3, 9), b = int(3, 9), c = int(2, 19); return { q: `How many are ${a} times ${b}, and ${c} more?`, x: `${a}*${b}+${c}` }; },
    ],
    // levels 5 and 6 are only reached on an endless Start round: negative answers (owner
    // 2026-12-30: zero and up early like the book, negatives at the hard levels of Start)
    5: [
      () => { const a = int(1, 20), b = a + int(1, 20); return { q: `${a} \u2212 ${b} = ?`, x: `${a}-${b}` }; },
      () => { const a = int(2, 30), b = int(1, 30); return { q: `\u2212${a} + ${b} = ?`, x: `-${a}+${b}` }; },
      () => { const a = int(2, 15), b = int(2, 15); return { q: `\u2212${a} \u2212 ${b} = ?`, x: `-${a}-${b}` }; },
    ],
    6: [
      () => { const a = int(2, 9), b = int(2, 9); return { q: `(\u2212${a}) \u00d7 ${b} = ?`, x: `(-${a})*${b}` }; },
      () => { const a = int(10, 40), b = int(10, 40), c = int(5, 30); return { q: `${a} \u2212 ${b} \u2212 ${c} = ?`, x: `${a}-${b}-${c}`, ok: a - b - c < 0 }; },
      () => { const b = int(2, 9), n = int(2, 9); return { q: `\u2212${b * n} \u00f7 ${b} = ?`, x: `-${b * n}/${b}` }; },
      () => { const a = int(2, 9), b = int(2, 9), c = int(10, 60); return { q: `${a} \u00d7 ${b} \u2212 ${c} = ?`, x: `${a}*${b}-${c}`, ok: a * b - c < 0 }; },
    ],
  };
  // level 7 and up (endless Start only, no top level): every kind again with numbers that grow
  // with the level (k = 2 at level 7, 3 at level 8, ...), negatives mixed in
  const k = lv - 5;
  kinds.more = [
    () => { const a = int(11, 10 + 5 * k), b = int(3, 9); return { q: `How many are ${a} times ${b}?`, x: `${a}*${b}` }; },
    () => { const b = int(6, 10 + k), n = int(6, 10 + k); return { q: `How many times is ${b} contained in ${b * n}?`, x: `${b * n}/${b}` }; },
    () => { const a = int(10 * k, 40 * k), b = int(10 * k, 40 * k), c = int(5 * k, 20 * k); return { q: `${a} + ${b} \u2212 ${c} = ?`, x: `${a}+${b}-${c}` }; },
    () => { const a = int(10 * k, 30 * k), b = a + int(5, 20 * k); return { q: `${a} \u2212 ${b} = ?`, x: `${a}-${b}` }; },
    () => { const a = int(3, 6 + k), b = int(3, 9), c = int(10, 20 * k); return { q: `(\u2212${a}) \u00d7 ${b} + ${c} = ?`, x: `(-${a})*${b}+${c}` }; },
  ];
  for (;;) {
    const p = pick(kinds[lv] || kinds.more)();
    if (p.ok === false) continue;
    return { q: p.q, x: p.x, u: p.u || '', lv };
  }
}
