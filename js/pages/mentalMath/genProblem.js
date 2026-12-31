// A fresh problem for the 1-minute challenge and the Daily 10 (levels 1 to 4; an endless Start round uses
// genLevel.js), built from the patterns of Ray's drills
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
  };
  for (;;) {
    const p = pick(kinds[lv])();
    if (p.ok === false) continue;
    return { q: p.q, x: p.x, u: p.u || '', lv };
  }
}
