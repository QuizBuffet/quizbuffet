// A glyph's strokes as lists of cubic curves, leaned to 52 degrees (shear.js), plus the box
// around it, in spaces with y up.
import { GLYPHS } from '../../data/spencerGlyphs.js';
import { shear } from './shear.js';
import { sectionCurves } from './sectionCurves.js';

export function glyphCurves(id) {
  const g = GLYPHS[id];
  const strokes = g.s.map(st => st.flatMap(sec => sectionCurves(sec.map(shear))));
  let x0 = Infinity; let x1 = -Infinity; let y0 = Infinity; let y1 = -Infinity;
  for (const st of strokes) for (const c of st) for (const [x, y] of c) {
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return { strokes, box: { x0, x1, y0, y1 } };
}
