// Level 13, an extra that is not in Ray's book: pi and circles, with pi as 22/7 so every answer is a whole
// number done in the head: every 7 across is 22 around. Across and center to edge are always multiples
// of 7, around always of 22, so nothing leaves a decimal. k grows the circle past level 13.
import { addSteps } from './addSteps.js';
import { divLine } from './divLine.js';
import { mulLine } from './mulLine.js';

const PI = 'Use \u03c0 = 22/7.', X = '\u00d7', D = '\u00f7';

export function genCircle(int, pick, k) {
  const m = int(1, 12 + 2 * (k - 1)), across = 7 * m, u = pick(['inches', 'feet', 'yards', 'miles']);
  const around = n => [divLine(7 * n, 7), mulLine(22, n)], key = 'pi';
  const inside = (r, half) => {
    const w = 22 * r / 7, o = r % 10, t = r - o;
    return { key: 'piIn', steps: [...(half ? [`half of ${2 * r} is ${r}, center to edge`] : []), `${r} ${D} 7 = ${r / 7}, and ${r / 7} ${X} 22 = ${w}`, ...(t ? [mulLine(w, t), `${w} ${X} ${o} = ${w * o}`, ...(half ? [`${w * t} + ${w * o} = ${w * r}`] : addSteps(w * t, w * o).slice(-2))] : [mulLine(w, r)])] };
  };
  const area = half => { const r = pick([7, 14, 21, 35]); return u === 'miles' ? null : [`A circle is ${half ? 2 * r : r} ${u} ${half ? 'across' : 'from center to edge'}. How many square ${u} inside? ${PI}`, half ? `(${2 * r}/2)*(${2 * r}/2)/7*22` : `${r}*${r}/7*22`, `square ${u}`, inside(r, half)]; };
  return pick([
    () => [`A circle is ${across} ${u} across. How far around? ${PI}`, `${across}/7*22`, u, { key, steps: around(m) }],
    () => [`A circle is ${22 * m} ${u} around. How far across? ${PI}`, `${22 * m}/22*7`, u, { key, steps: [divLine(22 * m, 22), mulLine(7, m)] }],
    () => (m > 6 + k ? null : [`A circle is ${across} ${u} from center to edge. How far around? ${PI}`, `${across}*2/7*22`, u, { key, steps: [mulLine(2, across), ...around(2 * m)] }]),
    // a wheel: how far it goes, and how many turns
    () => { const w = int(1, 5 + k), n = int(2, 12); return [`A wheel is ${7 * w} inches across. How many inches does it go in ${n} turns? ${PI}`, `${7 * w}/7*22*${n}`, 'inches', { key, steps: [...around(w), `${n} turns: ${mulLine(n, 22 * w)}`] }]; },
    () => { const w = pick([1, 5, 10]), n = int(2, 12); return [`A wheel is ${7 * w} inches across. How many turns does it make in ${22 * w * n} inches? ${PI}`, `${22 * w * n}/(${7 * w}/7*22)`, 'turns', { key, steps: [...around(w), divLine(22 * w * n, 22 * w)] }]; },
    () => area(false),
    () => area(true),
  ])();
}
