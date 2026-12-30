// The chord lengths (units) a drawing of a stroke may have and still count as that stroke. Forms
// told apart only by length (one fam: K and G, T and D, Ch, J and Sh...) split at the geometric
// mean of neighbours, so a long K is never taken for G; the outer ends are generous (half and
// twice the form's own length).
import { SH } from '../../data/shorthand.js';
import { samplePath } from './samplePath.js';
import { shapeOf } from './shapeOf.js';

export function chordOf(id) {
  return shapeOf(samplePath(SH.STROKES[id])).chord;
}

export function lengthBounds(id) {
  const s = SH.STROKES[id];
  const own = chordOf(id);
  const sibs = Object.keys(SH.STROKES).filter(k => SH.STROKES[k].fam && SH.STROKES[k].fam === s.fam).map(chordOf).sort((a, b) => a - b);
  const i = sibs.indexOf(own);
  const lo = i > 0 ? Math.sqrt(sibs[i - 1] * own) : own * 0.5;
  const hi = i < sibs.length - 1 ? Math.sqrt(sibs[i + 1] * own) : own * 2;
  return [lo, hi];
}
