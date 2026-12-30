// An item's form as an inline SVG (redrawn from the numbers in js/data/shorthand.js, never an
// image of the scan). Every form sits in the same 2.6 by 2 frame at the same scale, on a faint line
// of writing under its lowest point, so K is always half as long as G. Options: anim draws the
// stroke in the book's direction (CSS, only with no-preference motion), guide adds the start dot
// and an arrowhead at the stop, label is the accessible name (empty = decorative).
import { SH } from '../../data/shorthand.js';
import { samplePath } from './samplePath.js';
import { shapeOf } from './shapeOf.js';
import { itemInfo } from './itemInfo.js';

const S = 100, W = 260, H = 200;
const f1 = n => Math.round(n * 10) / 10;

function pathD(g, dx, dy) {
  const p = g.p, X = i => f1(p[i] * S + dx), Y = i => f1(p[i] * S + dy);
  if (g.kind === 'curve') return `M${X(0)} ${Y(1)}C${X(2)} ${Y(3)} ${X(4)} ${Y(5)} ${X(6)} ${Y(7)}`;
  if (g.kind === 'line') return `M${X(0)} ${Y(1)}L${X(2)} ${Y(3)}`;
  return samplePath(g, 28).map((q, i) => `${i ? 'L' : 'M'}${f1(q.x * S + dx)} ${f1(q.y * S + dy)}`).join('') + 'Z';
}

export function strokeSvg(id, { anim = false, guide = false, label = '', cls = '' } = {}) {
  const it = itemInfo(id);
  const g = SH.STROKES[it.form];
  const pts = samplePath(g);
  const s = shapeOf(pts);
  const markH = it.mark ? 0.22 : 0;
  const dx = W / 2 - ((s.box.minX + s.box.maxX) / 2) * S;
  const dy = H / 2 - ((s.box.minY + s.box.maxY + markH) / 2) * S;
  const base = f1(s.box.maxY * S + dy + 3);
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  let body;
  if (g.kind === 'dot') body = `<circle cx="${f1(dx)}" cy="${f1(dy)}" r="6" fill="currentColor"${anim ? ' class="sh-pop"' : ''}/>`;
  else body = `<path d="${pathD(g, dx, dy)}" pathLength="1" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"${anim ? ' class="sh-draw"' : ''}/>`;
  const cx = (s.box.minX + s.box.maxX) / 2 * S + dx, mY = s.box.maxY * S + dy;
  if (it.mark === 'dot') body += `<circle cx="${f1(cx)}" cy="${f1(mY + 12)}" r="4" fill="currentColor"/>`;
  if (it.mark === 'dash') body += `<path d="M${f1(cx - 3)} ${f1(mY + 22)}L${f1(cx + 3)} ${f1(mY + 10)}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`;
  if (guide && g.kind !== 'dot') {
    const a = pts[0], z = pts[pts.length - 1], y2 = pts[pts.length - 3];
    const ang = Math.atan2(z.y - y2.y, z.x - y2.x);
    const tip = d => `${f1(z.x * S + dx - 16 * Math.cos(ang + d))} ${f1(z.y * S + dy - 16 * Math.sin(ang + d))}`;
    const zx = f1(z.x * S + dx), zy = f1(z.y * S + dy);
    body = `<circle class="sh-start" cx="${f1(a.x * S + dx)}" cy="${f1(a.y * S + dy)}" r="9"/>${body}`;
    if (g.kind !== 'circle') body += `<path class="sh-arrow${anim ? ' sh-late' : ''}" d="M${tip(0.5)}L${zx} ${zy}L${tip(-0.5)}" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const line = g.kind === 'circle' || g.kind === 'dot' ? '' : `<line class="sh-base" x1="12" y1="${base}" x2="${W - 12}" y2="${base}"/>`;
  return `<svg class="sh-svg${cls ? ` ${cls}` : ''}" viewBox="0 0 ${W} ${H}" ${a11y}>${line}${body}</svg>`;
}
