// Fits a glyph into a w x h box (pixels), with half a space around it and the ruled line and head
// line always in view: map(point in spaces) -> [x, y] pixels, scale = pixels per space.
import { glyphCurves } from './glyphCurves.js';

export function glyphFit(id, w, h) {
  const { strokes, box } = glyphCurves(id);
  const pad = 0.45;
  const x0 = box.x0 - pad; const x1 = box.x1 + pad;
  const y0 = Math.min(box.y0, 0) - pad; const y1 = Math.max(box.y1, 1) + pad;
  const scale = Math.min(w / (x1 - x0), h / (y1 - y0), 150);
  const ox = (w - (x1 - x0) * scale) / 2; const oy = (h - (y1 - y0) * scale) / 2;
  const map = ([x, y]) => [ox + (x - x0) * scale, oy + (y1 - y) * scale];
  return { strokes, box, map, scale, rx: [ox, w - ox] };
}
