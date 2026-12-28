// One mental math warm-up question (the Other Side hub): a kind ('pct', 'tip', 'split', 'off'),
// amounts drawn from rand, the answer and three wrong choices, all in whole cents. Returns the
// i18n keys and variables for the stem and the worked "how" line, so the build and the page
// draw the same question in any language.
import { money } from './money.js';
import { pickInt } from './pickInt.js';
import { pctHow } from './pctHow.js';
import { splitHow } from './splitHow.js';

const PCT = [12, 15, 18, 22, 35, 45, 65];

export function warmQuestion(rand, kind) {
  let stem; let how; let answer; let near;
  if (kind === 'pct') {
    const p = PCT[pickInt(rand, 0, PCT.length - 1)];
    const a = pickInt(rand, 12, 96);
    answer = a * p;
    near = [p - 3, p + 2, p + 4, p - 5, p + 10].map(x => a * x);
    stem = ['os.warm.pct', { p, a: money(a * 100, true) }];
    how = pctHow(a, p, answer);
  } else if (kind === 'tip') {
    const p = rand() < 0.5 ? 15 : 20;
    const a = pickInt(rand, 18, 90);
    answer = a * p;
    near = [10, 12, 18, 25, p === 15 ? 20 : 15].map(x => a * x);
    stem = ['os.warm.tip', { p, a: money(a * 100, true) }];
    how = p === 15
      ? ['os.warm.howTip15', { a: money(a * 100, true), ten: money(a * 10), five: money(a * 5), answer: money(answer) }]
      : ['os.warm.howTip20', { a: money(a * 100, true), ten: money(a * 10), answer: money(answer) }];
  } else if (kind === 'split') {
    const n = pickInt(rand, 3, 6);
    const q = pickInt(rand, 8, 30);
    answer = q * 100;
    near = [q - 2, q + 1, q + 2, q + 3, q - 1].map(x => x * 100);
    stem = ['os.warm.split', { n, a: money(q * n * 100, true) }];
    how = splitHow(q * n, n, answer);
  } else {
    const p = [10, 20, 25, 30, 40, 50][pickInt(rand, 0, 5)];
    const a = pickInt(rand, 4, 24) * 5;
    answer = a * (100 - p);
    near = [a * p, a * (90 - p), a * (110 - p), a * (95 - p), a * (100 - p / 2)];
    stem = ['os.warm.off', { p, a: money(a * 100, true) }];
    // the worked line shows how the discount is found: 10% first (then times k), a quarter, or half
    const v = { p, a: money(a * 100, true), off: money(a * p), answer: money(answer) };
    how = p === 25 ? ['os.warm.howOffQuarter', v]
      : p === 50 ? ['os.warm.howOffHalf', v]
      : p === 10 ? ['os.warm.howOff', v]
      : ['os.warm.howOffTens', { ...v, ten: money(a * 10), k: p / 10 }];
  }
  const wrong = [...new Set(near.filter(c => c > 0 && c !== answer))].slice(0, 3);
  const choices = [answer, ...wrong];
  for (let i = choices.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  return { stem, how, answer, choices };
}
