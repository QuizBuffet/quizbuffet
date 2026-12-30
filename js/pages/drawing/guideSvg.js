// The guide under the tracing canvas, as SVG: the ruled line and head lines, a wide pale band
// along each stroke, a numbered dot and arrow where each stroke starts, and the pen line, which
// draws itself stroke by stroke (CSS, only with prefers-reduced-motion: no-preference) and then
// stays faint. top: true gives only the model line, drawn over the ink after Check to compare.
import { glyphFit } from './glyphFit.js';
import { curvesD } from './curvesD.js';
import { curvePoint } from './curvePoint.js';

const r1 = v => Math.round(v * 10) / 10;

export function guideSvg(id, w, h, { top = false, label = '' } = {}) {
  const { strokes, box, map, scale, rx } = glyphFit(id, w, h);
  const heads = [0, 1, ...(box.y1 > 2.6 ? [3] : box.y1 > 1.6 ? [2] : []), ...(box.y0 < -1.8 ? [-2] : box.y0 < -1 ? [-1.5] : [])];
  const rules = heads.map(y => {
    const py = r1(map([0, y])[1]);
    return `<line x1="${r1(rx[0])}" x2="${r1(rx[1])}" y1="${py}" y2="${py}" class="${y ? 'dr-rule' : 'dr-base'}"/>`;
  }).join('');
  const ds = strokes.map(st => curvesD(st, map));
  const band = ds.map(d => `<path d="${d}" class="dr-band" style="stroke-width:${r1(scale * 0.22)}px"/>`).join('');
  const pen = ds.map((d, i) => `<path d="${d}" pathLength="1" class="dr-pen" style="stroke-width:${r1(Math.max(2, scale * 0.05))}px;animation-delay:${(i * 1.3).toFixed(1)}s"/>`).join('');
  const dot = Math.max(11, scale * 0.13);
  const starts = strokes.map((st, i) => {
    const [ax, ay] = map(st[0][0]);
    const [bx, by] = map(curvePoint(st[0], 0.35));
    const ang = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
    const tip = dot * 2.4;
    return `<g class="dr-start"><path d="M${r1(dot * 1.3)} ${r1(-dot * 0.55)}L${r1(tip)} 0L${r1(dot * 1.3)} ${r1(dot * 0.55)}Z" transform="translate(${r1(ax)} ${r1(ay)}) rotate(${r1(ang)})" class="dr-arrow"/><circle cx="${r1(ax)}" cy="${r1(ay)}" r="${r1(dot)}"/><text x="${r1(ax)}" y="${r1(ay)}" dy="0.35em" style="font-size:${r1(dot * 1.3)}px">${i + 1}</text></g>`;
  }).join('');
  if (top) return `<svg class="dr-top" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${ds.map(d => `<path d="${d}" class="dr-model" style="stroke-width:${r1(Math.max(2, scale * 0.04))}px"/>`).join('')}</svg>`;
  return `<svg class="dr-guide" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${rules}${band}${pen}${starts}</svg>`;
}
