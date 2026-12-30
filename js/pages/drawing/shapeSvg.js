// One of the outlines to copy (js/data/ruskinShapes.js) as a small SVG, side x side pixels.
import { SHAPES } from '../../data/ruskinShapes.js';
import { sectionCurves } from './sectionCurves.js';
import { curvesD } from './curvesD.js';

export function shapeSvg(name, side, cls = 'dr-shape') {
  const d = curvesD(sectionCurves(SHAPES[name]), ([x, y]) => [x * side, y * side]);
  return `<svg class="${cls}" width="${side}" height="${side}" viewBox="0 0 ${side} ${side}" aria-hidden="true"><path d="${d}"/></svg>`;
}
