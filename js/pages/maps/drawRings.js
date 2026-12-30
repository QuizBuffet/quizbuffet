// Tap circles: every shape the round asks about that is smaller than MAPS.TINY_PX on screen gets a
// circle of MAPS.RING_PX around a point inside it, redrawn whenever the zoom changes, so the
// smallest islands can be tapped. In Name it, a tiny highlighted country gets a ring that only shows it.
import { MAPS } from '../../data/maps.js';

export function drawRings(svg, run, ids, scale) {
  const g = svg.querySelector('.mp-rings');
  if (!g) return;
  const r = MAPS.RING_PX / scale;
  const q = run.qs[run.i];
  const got = run.got[run.i];
  g.innerHTML = run.map.shapes.filter(s => ids.has(s.id) && s.c && Math.max(s.b[2] - s.b[0], s.b[3] - s.b[1]) * scale < MAPS.TINY_PX).map(s => {
    const cls = run.mode === 'name' ? 'mp-ring mp-ring-t' : `mp-ring${got == null ? '' : s.id === q.id ? ' mp-ring-ok' : s.id === got ? ' mp-ring-no' : ''}`;
    return `<circle class="${cls}" data-id="${s.id}" cx="${s.c[0]}" cy="${s.c[1]}" r="${r.toFixed(2)}"/>`;
  }).join('');
}
