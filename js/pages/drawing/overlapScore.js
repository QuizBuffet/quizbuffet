// Exercise V (Ruskin: tint a letter into shape, with no outline): ink and shape are masks of the
// same size (arrays of 0 or 1). Score from the overlap (shared area over joined area); an
// overlap of 0.65 or more counts in full, since shading by eye never fills a letter exactly.
export function overlapScore(ink, shape) {
  let both = 0; let either = 0;
  for (let i = 0; i < shape.length; i++) {
    if (ink[i] && shape[i]) both += 1;
    if (ink[i] || shape[i]) either += 1;
  }
  const iou = either ? both / either : 0;
  return { score: Math.round(100 * Math.min(1, iou / 0.65)), iou };
}
