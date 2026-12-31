// Levels 1 to 42 of the ladder (mentalMathLadder.js): small plus and minus, two digits, the times tables
// one at a time and dividing by the same numbers. Every problem stays inside its level: sums to
// about 100, tables to 12 x 12. tables: the ones of the level. Returns [question, expression, unit, trick]
// or a falsy value to draw again.
const M = '\u2212', X = '\u00d7', D = '\u00f7';

export function genEasy(id, int, pick, tables) {
  const add = (a, b) => pick([[`${a} and ${b} are how many?`, `${a}+${b}`], [`${a} + ${b} = ?`, `${a}+${b}`]]);
  const less = (a, b) => pick([[`${b} from ${a} leaves how many?`, `${a}-${b}`], [`${a} less ${b} are how many?`, `${a}-${b}`]]);
  const story = (a, b) => pick([[`A farmer had ${a} sheep and sold ${b}. How many were left?`, `${a}-${b}`, 'sheep'], [`${b} of the ${a} apples on a tree fell off. How many are still on it?`, `${a}-${b}`, 'apples']]);
  const times = b => {
    const a = int(2, 12);
    return pick([[`How many are ${a} times ${b}?`, `${a}*${b}`], [`${b} ${X} ${a} = ?`, `${b}*${a}`], [`If 1 yard of ribbon cost ${b} cents, what will ${a} yards cost?`, `${b}*${a}`, 'cents']]);
  };
  const divide = b => {
    const a = int(2, 12), f = pick(['apples', 'pears', 'oranges', 'lemons', 'marbles']);
    return pick([[`How many times is ${b} contained in ${a * b}?`, `${a * b}/${b}`], [`${a * b} ${D} ${b} = ?`, `${a * b}/${b}`], [`At ${b} cents each, how many ${f} can you buy for ${a * b} cents?`, `${a * b}/${b}`, f]]);
  };
  const plus2 = (a, b) => pick([add(a, b), [`Two boys picked ${a} and ${b} nuts. How many did both pick?`, `${a}+${b}`, 'nuts']]);
  const minus2 = (a, b) => pick([less(a, b), story(a, b)]);
  const kinds = {
    to5: () => { const a = int(1, 4); return add(a, int(1, 5 - a)); },
    to10: () => { const a = int(1, 9); return add(a, int(1, 10 - a)); },
    doubles: () => { const a = int(1, 10); return pick([add(a, a), [`Double ${a} is how many?`, `${a}+${a}`]]); },
    pairs: () => { const a = int(1, 9); return pick([[`${a} and how many make 10?`, `10-${a}`], [`What must be added to ${a} to make 10?`, `10-${a}`]]); },
    to20: () => { const a = int(2, 10), b = int(2, 10); return a + b > 10 && add(a, b); },
    three: () => { const a = int(1, 6), b = int(1, 6), c = int(1, 6); return [`${a} and ${b} and ${c} are how many?`, `${a}+${b}+${c}`]; },
    less10: () => { const a = int(2, 9); return less(a, int(1, a - 1)); },
    from10: () => less(10, int(1, 9)),
    less20: () => less(int(11, 20), int(2, 9)),
    rowSmall: () => { const a = int(3, 10), b = int(2, 8), c = int(2, 9); return int(0, 1) ? [`${a} + ${b} ${M} ${c} = ?`, `${a}+${b}-${c}`] : a > c && [`${a} ${M} ${c} + ${b} = ?`, `${a}-${c}+${b}`]; },
    missing: () => { const a = int(2, 12), b = a + int(2, 8); return [`What must be added to ${a} to make ${b}?`, `${b}-${a}`]; },
    onTen: () => add(int(2, 9) * 10, int(1, 9)),
    noCarry: () => { const a = int(2, 9) * 10 + int(1, 8); return add(a, int(1, 9 - (a % 10))); },
    carry: () => { const o = int(2, 9); return add(int(1, 8) * 10 + o, int(10 - o, 9)); },
    tens: () => { const a = int(1, 9) * 10 + (int(0, 1) ? int(1, 9) : 0), b = int(1, 9) * 10; return int(0, 1) ? a + b < 100 && add(a, b) : a > b && less(a, b); },
    two: () => { const a = int(11, 78), b = int(11, 78); return a + b < 100 && (a % 10) + (b % 10) < 10 && b % 10 && plus2(a, b); },
    twoCarry: () => { const a = int(12, 78), b = int(12, 78); return a + b <= 100 && (a % 10) + (b % 10) > 9 && plus2(a, b); },
    lessTwo: () => { const a = int(23, 99), b = int(11, 88); return a - b > 9 && b % 10 && a % 10 >= b % 10 && minus2(a, b); },
    borrow: () => { const a = int(21, 98), b = int(12, 89); return a - b > 1 && a % 10 < b % 10 && minus2(a, b); },
    row: () => {
      const a = int(20, 60), b = int(3, 19), c = int(3, 20);
      return pick([[`Ann had ${a} cents, spent ${b} and then earned ${c}. How many cents has Ann now?`, `${a}-${b}+${c}`, 'cents'], [`${a} + ${b} ${M} ${c} = ?`, `${a}+${b}-${c}`], [`${a} ${M} ${b} + ${c} = ?`, `${a}-${b}+${c}`]]);
    },
    x: () => times(pick(tables)),
    d: () => divide(pick(tables)),
    table: () => times(int(2, 12)),
    divideAll: () => divide(int(2, 12)),
    twoSteps: () => {
      const a = int(2, 9), b = int(2, 9), c = int(2, 12);
      return pick([times(int(2, 12)), divide(int(2, 12)), [`How many are ${a} times ${b}, and ${c} more?`, `${a}*${b}+${c}`], a * b > c && [`${a} ${X} ${b} ${M} ${c} = ?`, `${a}*${b}-${c}`], [`${a * b} ${D} ${b} + ${c} = ?`, `${a * b}/${b}+${c}`]]);
    },
  };
  // the mixed level that ends a stage
  const mix = { mixSmall: ['to20', 'three', 'less20', 'from10', 'rowSmall', 'missing'], mixTwo: ['carry', 'tens', 'two', 'twoCarry', 'lessTwo', 'borrow', 'row'] }[id];
  return kinds[mix ? pick(mix) : id]();
}
