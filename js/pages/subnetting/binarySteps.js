// The worked steps for one binary or hex conversion (snt.step.* keys with their values).
import { toBin8 } from './toBin8.js';
import { placeSum } from './placeSum.js';

export function binarySteps(kind, v) {
  const hex = v.toString(16).toUpperCase();
  const bin = toBin8(v & 255);
  const nib = [bin.slice(0, 4), bin.slice(4)];
  const hx = nib.map(b => parseInt(b, 2).toString(16).toUpperCase());
  if (v === 0 && kind === 'd2b') return [{ key: 'snt.step.zeroD', vars: {} }];
  if (v === 0 && kind === 'b2d') return [{ key: 'snt.step.zeroB', vars: { bin } }];
  if (kind === 'd2b') return [{ key: 'snt.step.places', vars: {} }, { key: 'snt.step.d2b', vars: { v, sum: placeSum(v), bin } }];
  if (kind === 'b2d') return [{ key: 'snt.step.places', vars: {} }, { key: 'snt.step.b2d', vars: { bin, sum: placeSum(v), v } }];
  if (kind === 'b2h') return [{ key: 'snt.step.b2h', vars: { bin, a: nib[0], b: nib[1], ha: hx[0], hb: hx[1], hex: hx.join('') } }];
  if (kind === 'h2b') return [{ key: 'snt.step.h2b', vars: { hex: hx.join(''), a: nib[0], b: nib[1], ha: hx[0], hb: hx[1], bin } }];
  if (kind === 'h2d') {
    const terms = [...hex].map((d, i) => `${parseInt(d, 16)} × ${16 ** (hex.length - 1 - i)}`).join(' + ');
    return [{ key: 'snt.step.hexDigits', vars: {} }, { key: 'snt.step.h2d', vars: { terms, v } }];
  }
  if (v < 16) return [{ key: 'snt.step.small', vars: { v, hex } }];
  const steps = [];
  for (let n = v; n > 0; n = Math.floor(n / 16)) {
    steps.push({ key: 'snt.step.div', vars: { n, q: Math.floor(n / 16), r: n % 16, d: (n % 16).toString(16).toUpperCase() } });
  }
  steps.push({ key: 'snt.step.read', vars: { hex } });
  return steps;
}
