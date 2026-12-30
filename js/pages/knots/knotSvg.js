// One knot drawing as an inline SVG (our own drawings, see "Knots" in CLAUDE.md). A figure is
// { o: objects, r: ropes, l: layers, a: arrows } from js/data/knotFigs.js:
// - o: ['post', x, y, w, h] a wooden post or log, ['rod', x, y, w, h] a metal rail, ['ring', cx, cy, r],
//   ['box', x, y, w, h] a load;
// - r: ropes { c: colour 0 or 1, p: [x, y, ...] points, e: 1 when the last point is a cut end };
// - l: draw order, 'o0' an object, 'r0' a whole rope, 'r0:3-5' points 3 to 5 of rope 0 again on
//   top (that part goes over); without l, objects then ropes;
// - a: arrows [x, y, ...] showing where the end goes next.
// Each rope is a dark outline under a coloured core, so a crossing shows which part is on top.
import { smoothPath } from './smoothPath.js';

const FILL = ['#f3e3b5', '#8fc4ff'];
const EDGE = '#050a1f';

function obj(o) {
  const [k, x, y, w, h] = o;
  if (k === 'ring') return `<circle cx="${x}" cy="${y}" r="${w}" fill="none" stroke="${EDGE}" stroke-width="11"/><circle cx="${x}" cy="${y}" r="${w}" fill="none" stroke="#c3c9e0" stroke-width="6"/>`;
  if (k === 'box') return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#6b5236" stroke="#d9b14a" stroke-width="2"/><path d="M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}" stroke="#d9b14a" stroke-width="1.5" opacity="0.6"/>`;
  const fill = k === 'rod' ? '#8e98c8' : '#a07a4c';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}" fill="${fill}" stroke="${EDGE}" stroke-width="2.5"/>`;
}

function rope(rp, a, b, all) {
  const d = smoothPath(rp.p, a, b);
  // a range on top ends square in its outline, but its core ends round, so no dark seam crosses the rope
  const cap = all ? 'round' : 'butt';
  let s = `<path d="${d}" fill="none" stroke="${EDGE}" stroke-width="17" stroke-linecap="${cap}"/><path d="${d}" fill="none" stroke="${FILL[rp.c || 0]}" stroke-width="11" stroke-linecap="round"/>`;
  const last = rp.p.length / 2 - 1;
  if (rp.e && b === last) s += `<circle cx="${rp.p[2 * last]}" cy="${rp.p[2 * last + 1]}" r="4" fill="#d9b14a"/>`;
  return s;
}

function arrow(p) {
  const n = p.length / 2 - 1;
  const [x1, y1, x2, y2] = [p[2 * n - 2], p[2 * n - 1], p[2 * n], p[2 * n + 1]];
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const h = (da) => `${Math.round((x2 - 12 * Math.cos(ang + da)) * 10) / 10} ${Math.round((y2 - 12 * Math.sin(ang + da)) * 10) / 10}`;
  return `<g class="kn-arrow"><path class="kn-arrow-line" d="${smoothPath(p)}" fill="none" stroke="#f0d588" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/><path d="M${h(-0.5)}L${x2} ${y2}L${h(0.5)}" fill="none" stroke="#f0d588" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

export function knotSvg(fig, label) {
  const layers = fig.l || [...(fig.o || []).map((x, i) => `o${i}`), ...fig.r.map((x, i) => `r${i}`)];
  const body = layers.map(L => {
    if (L[0] === 'o') return obj(fig.o[Number(L.slice(1))]);
    const [id, range] = L.slice(1).split(':');
    const rp = fig.r[Number(id)];
    if (!range) return rope(rp, 0, rp.p.length / 2 - 1, true);
    const [a, b] = range.split('-').map(Number);
    return rope(rp, a, b, false);
  }).join('');
  const arrows = (fig.a || []).map(arrow).join('');
  return `<svg class="kn-svg" viewBox="0 0 320 200" role="img" aria-label="${label}" focusable="false">${body}${arrows}</svg>`;
}
