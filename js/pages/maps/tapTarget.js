// The shape a tap at (x, y) means. A tap circle wins over the land under it, so a country inside
// another (the Holy See in Italy) can be tapped, unless that land is itself small on screen (under
// MAPS.MID_PX, like Maryland under Delaware's circle): then the land under the finger is meant.
// Where circles overlap, the nearest centre wins.
import { MAPS } from '../../data/maps.js';

export function tapTarget(svg, x, y) {
  const els = document.elementsFromPoint(x, y).filter(el => el.dataset?.id && svg.contains(el));
  const path = els.find(el => el.tagName.toLowerCase() === 'path');
  const rings = els.filter(el => el.tagName.toLowerCase() === 'circle');
  if (!rings.length) return path ? path.dataset.id : null;
  const dist = el => { const r = el.getBoundingClientRect(); return Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y); };
  const ring = rings.sort((a, b) => dist(a) - dist(b))[0];
  if (!path || path.dataset.id === ring.dataset.id) return ring.dataset.id;
  const b = path.getBoundingClientRect();
  return Math.max(b.width, b.height) < MAPS.MID_PX ? path.dataset.id : ring.dataset.id;
}
