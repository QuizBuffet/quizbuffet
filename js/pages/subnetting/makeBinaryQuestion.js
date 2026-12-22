// One random binary or hex conversion: decimal, 8-bit binary and hex both ways (octets 0 to
// 255; decimal and hex also up to 65535). `answer` is shown and used for choices, `key` is what
// a typed answer must parse to (parseAnswer).
import { randInt } from './randInt.js';
import { toBin8 } from './toBin8.js';
import { binarySteps } from './binarySteps.js';
import { fillChoices } from './fillChoices.js';

const KINDS = ['d2b', 'b2d', 'd2h', 'h2d', 'b2h', 'h2b'];
const INPUT = { d2b: 'bin', b2d: 'dec', d2h: 'hex', h2d: 'dec', b2h: 'hex', h2b: 'bin' };

export function makeBinaryQuestion() {
  const kind = KINDS[Math.floor(Math.random() * KINDS.length)];
  const wide = (kind === 'd2h' || kind === 'h2d') && Math.random() < 0.5;
  const max = wide ? 65535 : 255;
  const v = wide ? randInt(256, 65535) : randInt(0, 255);
  const hexOf = n => n.toString(16).toUpperCase();
  const shown = {
    bin: n => toBin8(n),
    dec: n => String(n),
    hex: n => (kind === 'b2h' ? hexOf(n).padStart(2, '0') : hexOf(n)),
  }[INPUT[kind]];
  const keyOf = { bin: n => toBin8(n), dec: n => String(n), hex: hexOf }[INPUT[kind]];
  const flips = [1, 2, 4, 8, 16, 32, 64, 128].map(b => v ^ b);
  const near = [v + 1, v - 1, v + 16, v - 16, ...flips, parseInt(String(v).slice(0, 4), 16)]
    .filter(n => Number.isInteger(n) && n >= 0 && n <= max && n !== v);
  const cand = near.sort(() => Math.random() - 0.5).map(shown);
  return {
    drill: 'binary', kind, input: INPUT[kind], answer: shown(v), key: keyOf(v),
    prompt: { key: `snt.q.${kind}`, vars: { v, bin: toBin8(v & 255), hex: kind === 'h2b' ? hexOf(v).padStart(2, '0') : hexOf(v) } },
    choices: fillChoices(shown(v), cand, () => shown(randInt(0, max))),
    steps: binarySteps(kind, v),
  };
}
