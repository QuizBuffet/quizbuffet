// The look of type block k in a row: the cream, saffron, cream, denim, cream, tomato rhythm of
// the mockups and a small fixed tilt (degrees), so a redraw never reshuffles colours or angles.
const COLORS = ['cream', 'saf', 'cream', 'den', 'cream', 'tom', 'cream', 'saf'];
const TILTS = [-2, 1.5, -1, 2.5, -1.5, 1, -2.5, 1.8, -0.8];

export function scrBlockLook(k) {
  return { c: COLORS[k % COLORS.length], r: TILTS[k % TILTS.length] };
}
