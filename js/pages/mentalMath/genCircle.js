// Level 13, pi and circles, with pi as 22/7 so every answer is a whole number done in the head: every
// 7 across is 22 around. Across and center to edge are always multiples of 7, around always of 22, so
// nothing leaves a decimal. k grows the circle past level 13.
const PI = 'Use \u03c0 = 22/7.', X = '\u00d7', D = '\u00f7';

export function genCircle(int, pick, k) {
  const m = int(1, 9 + 2 * (k - 1)), across = 7 * m, u = pick(['inches', 'feet', 'yards', 'miles']);
  const around = n => [`${7 * n} ${D} 7 = ${n}`, `${n} ${X} 22 = ${22 * n}`], key = 'pi';
  return pick([
    () => [`A circle is ${across} ${u} across. How far around? ${PI}`, `${across}/7*22`, u, { key, steps: around(m) }],
    () => [`A circle is ${22 * m} ${u} around. How far across? ${PI}`, `${22 * m}/22*7`, u, { key, steps: [`${22 * m} ${D} 22 = ${m}`, `${m} ${X} 7 = ${across}`] }],
    () => (m > 6 + k ? null : [`A circle is ${across} ${u} from center to edge. How far around? ${PI}`, `${across}*2/7*22`, u, { key, steps: [`2 ${X} ${across} = ${2 * across}`, ...around(2 * m)] }]),
    () => { const r = 7 * int(1, 2); return u === 'miles' ? null : [`A circle is ${r} ${u} from center to edge. How many square ${u} inside? ${PI}`, `${r}*${r}/7*22`, `square ${u}`, { key: 'piIn', steps: [`${r} ${X} ${r} = ${r * r}`, `${r * r} ${D} 7 = ${r * r / 7}`, `${r * r / 7} ${X} 22 = ${r * r / 7 * 22}`] }]; },
  ])();
}
