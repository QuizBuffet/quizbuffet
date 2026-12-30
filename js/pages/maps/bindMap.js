// Drag to move, pinch or the mouse wheel to zoom, and a tap (a press that moved less than
// MAPS.DRAG_PX) to answer, on the map of the question on screen. Keeps run.view current and calls
// paint() after every move; tap(id) gets the shape (or tap circle) under the finger, or null.
import { MAPS } from '../../data/maps.js';
import { clampView } from './viewBox.js';
import { tapTarget } from './tapTarget.js';

export function bindMap(svg, run, paint, tap) {
  const pts = new Map();
  let moved = 0, pinch = null, multi = false;
  const size = () => svg.getBoundingClientRect();
  const aspect = () => { const r = size(); return r.width / Math.max(1, r.height); };
  const span = () => { const r = size(); return { r, vb: svg.viewBox.baseVal }; };

  function zoomAt(clientX, clientY, f) {
    const { r, vb } = span();
    const px = (clientX - r.left) / r.width, py = (clientY - r.top) / r.height;
    const x = vb.x + px * vb.width, y = vb.y + py * vb.height;
    const w = vb.width / f, h = vb.height / f;
    run.view = clampView({ cx: x - px * w + w / 2, cy: y - py * h + h / 2, z: run.view.z * f }, run.map, aspect());
    paint();
  }

  svg.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    try { svg.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) { moved = 0; multi = false; }
    if (pts.size === 2) {
      multi = true;
      const [a, b] = [...pts.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) };
    }
  });
  svg.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (pts.size === 2 && pinch) {
      p.x = e.clientX; p.y = e.clientY;
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch.d > 0) zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, d / pinch.d);
      pinch.d = d;
      return;
    }
    moved += Math.hypot(dx, dy);
    p.x = e.clientX; p.y = e.clientY;
    if (moved < MAPS.DRAG_PX) return;
    const { r, vb } = span();
    run.view = clampView({ cx: run.view.cx - dx * vb.width / r.width, cy: run.view.cy - dy * vb.height / r.height, z: run.view.z }, run.map, aspect());
    paint();
  });
  const up = e => {
    if (!pts.has(e.pointerId)) return;
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = null;
    if (e.type !== 'pointerup' || pts.size || multi || moved >= MAPS.DRAG_PX) return;
    tap(tapTarget(svg, e.clientX, e.clientY));
  };
  svg.addEventListener('pointerup', up);
  svg.addEventListener('pointercancel', up);
  svg.addEventListener('wheel', e => {
    e.preventDefault();
    zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.002));
  }, { passive: false });
}
