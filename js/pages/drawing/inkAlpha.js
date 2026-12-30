// The player's ink redrawn on an n x n canvas off screen (the same pen as on screen, scaled), as
// darkness 0 to 1 per pixel, row by row. Scores are measured on this, not on the screen, so they
// do not depend on the screen size.
import { DR } from '../../data/drawing.js';
import { drawStrokes } from './drawStrokes.js';

export function inkAlpha(ink, kind, n) {
  const c = document.createElement('canvas');
  c.width = n; c.height = n;
  const g = c.getContext('2d');
  drawStrokes(g, ink, n, n, Math.max(1, DR.PEN[kind] * n), DR.INK[kind]);
  const px = g.getImageData(0, 0, n, n).data;
  const out = new Float32Array(n * n);
  for (let i = 0; i < out.length; i++) out[i] = px[i * 4 + 3] / 255;
  return out;
}
