// True when the visitor asked for less motion (prefers-reduced-motion: reduce); JS-driven
// animations (Web Animations, count-ups, confetti) check it and draw the end state instead.
export function reducedMotion() {
  try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) { return false; }
}
