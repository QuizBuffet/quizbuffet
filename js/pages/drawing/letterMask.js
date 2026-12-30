// Exercise V's letter as a mask (1 inside the letter) on an n x n canvas off screen.
import { letterFit } from './letterFit.js';

export function letterMask(letter, n) {
  const c = document.createElement('canvas');
  c.width = n; c.height = n;
  const g = c.getContext('2d');
  const f = letterFit(g, letter, n);
  g.font = f.font;
  g.fillText(letter, f.x, f.y);
  const px = g.getImageData(0, 0, n, n).data;
  const out = new Uint8Array(n * n);
  for (let i = 0; i < out.length; i++) out[i] = px[i * 4 + 3] > 128 ? 1 : 0;
  return out;
}
