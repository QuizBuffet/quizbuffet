// Points every `step` along a stroke (a list of cubic curves), in the stroke's own order, so the
// trace score can tell which way the pen went. A dot (a very short stroke) gives one point.
import { curvePoint } from './curvePoint.js';

export function sampleStroke(curves, step) {
  const fine = [];
  for (const c of curves) for (let i = 0; i <= 24; i++) {
    if (i === 0 && fine.length) continue;
    fine.push(curvePoint(c, i / 24));
  }
  const out = [fine[0]];
  let carry = 0;
  for (let i = 1; i < fine.length; i++) {
    const [ax, ay] = fine[i - 1]; const [bx, by] = fine[i];
    const len = Math.hypot(bx - ax, by - ay);
    let pos = step - carry;
    while (pos <= len) {
      const k = pos / len;
      out.push([ax + (bx - ax) * k, ay + (by - ay) * k]);
      pos += step;
    }
    carry = len - (pos - step);
  }
  return out;
}
