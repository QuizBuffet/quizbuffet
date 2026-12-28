// Adds an element's own CSS transform (a tucked side tab, a centred bar) after each keyframe's
// motion, so animating a section never undoes where its stylesheet put it.
export function withBase(frames, base) {
  if (!base || base === 'none') return frames;
  return frames.map(f => (f.transform ? { ...f, transform: f.transform === 'none' ? base : `${f.transform} ${base}` } : f));
}
