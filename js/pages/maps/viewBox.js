// The map's view as { cx, cy, z } (centre in map units, zoom 1 = the whole map fits the stage),
// turned into a viewBox with the stage's own shape, so a zoomed map fills the stage.
import { MAPS } from '../../data/maps.js';

export function fitWidth(map, aspect) {
  return Math.max(map.w, map.h * aspect);
}

export function clampView(view, map, aspect) {
  const z = Math.min(MAPS.ZOOM_MAX, Math.max(1, view.z));
  const w = fitWidth(map, aspect) / z, h = w / aspect;
  const lim = (c, span, size) => (span >= size ? size / 2 : Math.min(size - span / 2, Math.max(span / 2, c)));
  return { cx: lim(view.cx, w, map.w), cy: lim(view.cy, h, map.h), z };
}

export function viewBox(view, map, aspect) {
  const w = fitWidth(map, aspect) / view.z, h = w / aspect;
  return [view.cx - w / 2, view.cy - h / 2, w, h];
}

// A view that shows one shape (box b) at about a third of the stage, with its region around it.
export function viewOn(b, map, aspect) {
  const w = Math.max((b[2] - b[0]) * 3, (b[3] - b[1]) * 3 * aspect, map.w / 6);
  return clampView({ cx: (b[0] + b[2]) / 2, cy: (b[1] + b[3]) / 2, z: fitWidth(map, aspect) / w }, map, aspect);
}
