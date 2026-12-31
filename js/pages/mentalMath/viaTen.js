// Splits every plus or minus line of a trick that passes a ten so it stops at the ten (owner
// 2026-12-30: "64 - 4 then 60 - 4, remember the ten factors"): "64 − 8 = 56" becomes "64 − 4 = 60"
// and "60 − 4 = 56". A number of 10 or more goes tens first, then its ones the same way. Lines that
// pass no ten stay as they are, and a trick that would get longer than max lines is left alone.
import { signed } from './signed.js';

const LINE = /^([\d,]+) ([+\u2212]) ([\d,]+) = ([\d,]+)$/;
const int = s => Number(s.replace(/,/g, ''));

export function viaTen(steps, max) {
  const out = steps.flatMap(st => {
    const m = LINE.exec(st);
    if (!m) return [st];
    const up = m[2] === '+', a = int(m[1]), b = int(m[3]), o = b % 10;
    const gap = up ? 10 - (a % 10) : a % 10;
    // passes a ten in the ones, or takes ones away from a round number together with tens
    if (!o || b >= 1000 || !((a % 10 && o > gap) || (!up && !(a % 10) && b > 10))) return [st];
    const parts = [b - o, ...(a % 10 && o > gap ? [gap, o - gap] : [o])].filter(Boolean);
    let v = a;
    return parts.map(p => { const from = v; v = up ? v + p : v - p; return `${signed(from)} ${m[2]} ${signed(p)} = ${signed(v)}`; });
  });
  return out.length <= max ? out : steps;
}
