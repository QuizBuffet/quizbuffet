// Leans an upright glyph point by the Spencerian slant: x grows by y / tan(52 degrees), so a
// vertical line comes out at 52 degrees from the ruled line (DR.SLANT, js/data/drawing.js).
import { DR } from '../../data/drawing.js';

export const LEAN = 1 / Math.tan((DR.SLANT * Math.PI) / 180);

export function shear([x, y]) {
  return [x + y * LEAN, y];
}
