// The letter models of the drawing and cursive game (see "Drawing and cursive" in CLAUDE.md),
// drawn by QuizBuffet from the descriptions and plates of the Spencerian Key to Practical
// Penmanship (1866). Each glyph is written UPRIGHT in units of one "space" (the height of a
// small i): x to the right, y up, the ruled line at y = 0. js/pages/drawing/shear.js then leans
// every point by the regular slant of 52 degrees, so a straight downstroke written here as a
// vertical run (same x) comes out on 52 degrees; scripts/build-drawing.mjs checks that and each
// glyph's height (h: [lowest y, highest y], from the Key) on every build.
//
// A glyph is a list of strokes (pen down to pen up), a stroke a list of sections, a section a list
// of points. Consecutive sections meet at a shared point: a sharp (angular) joining. Inside a
// section the points are joined by a smooth curve; a section of two points is a straight line.
// a: the principles in order, as the Key's "Analysis" gives them (numbers 1 to 8).
// f: the Key's "Probable Faults" for the letter, as keys of drawing.fault.* (our own words).

const S = 0.8; // space between the downstrokes of n, m, u
const C = 0.6; // width of a lead-in or ending curve

// right curve going up: flat at first, then steep (the right side of an oval)
function rc(x0, x1, y0 = 0, y1 = 1) {
  const d = x1 - x0; const h = y1 - y0;
  return [[x0, y0], [x0 + d * 0.42, y0 + h * 0.25], [x0 + d * 0.78, y0 + h * 0.58], [x1, y1]];
}
// left curve going up: steep at first, then flat (the left side of an oval)
function lc(x0, x1, y0 = 0, y1 = 1) {
  const d = x1 - x0; const h = y1 - y0;
  return [[x0, y0], [x0 + d * 0.1, y0 + h * 0.42], [x0 + d * 0.38, y0 + h * 0.8], [x1, y1]];
}
// left curve up from (x0, 0), upper turn, straight down at x = a to y = yEnd
function hump(x0, a, yEnd = 0) {
  return [...lc(x0, a - 0.2, 0, 0.97), [a - 0.06, 0.95], [a, 0.8], [a, 0.45], [a, yEnd]];
}
// straight down at x = a from y = top, lower turn, right curve up to (x1, y1)
function downUp(a, x1, top = 1, y1 = 1) {
  return [[a, top], [a, (top + 0.2) / 2], [a, 0.2], [a + 0.03, 0.06], [a + 0.13, 0], [a + 0.27, 0.06], ...rc(a + 0.27, x1, 0.06, y1).slice(1)];
}
// a dot one space above the top of a short downstroke at x = a
function dot(a, y = 2) {
  return [[[a, y], [a, y - 0.08]]];
}
// the right curve's finish: a short curve lying flat, half a space long
function flat(x) {
  return [[x, 1], [x + 0.24, 0.93], [x + 0.5, 0.98]];
}
// extended loop, three spaces tall, crossing at y = 1 over the straight line at x = a
function loopUp(a) {
  return [[0, 0], [a * 0.55, 0.38], [a, 1], [a + 0.3, 1.9], [a + 0.24, 2.7], [a, 3], [a - 0.15, 2.75], [a - 0.14, 1.9], [a, 1], [a, 0.55]];
}
// inverted loop from the top of a downstroke at x = a, two spaces below the line, crossing on it
function loopDown(a, top = 1) {
  return [[a, top], [a, 0], [a, -1], [a + 0.14, -1.75], [a, -2], [a - 0.24, -1.8], [a - 0.3, -0.9], [a, 0], [a + 0.32, 0.45], [a + 0.6, 1]];
}
// the oval of a, d, g, q: left curve up to the top at x = a, then the oval back to it
function ovalA(a) {
  return [
    lc(0, a, 0, 1),
    [[a, 1], [a - 0.24, 0.92], [a - 0.45, 0.62], [a - 0.52, 0.26], [a - 0.44, 0.04], [a - 0.3, 0], [a - 0.14, 0.12], [a - 0.04, 0.5], [a, 1]],
  ];
}

export const GLYPHS = {
  // the eight principles
  p1: { h: [0, 1], a: [1], f: ['slant', 'straight'], s: [[[[0, 1], [0, 0]]]] },
  p2: { h: [0, 1], a: [2], f: ['curveKind', 'slant'], s: [[rc(0, C)]] },
  p3: { h: [0, 1], a: [3], f: ['curveKind', 'slant'], s: [[lc(0, C)]] },
  p4: { h: [0, 3], a: [4], f: ['loopWide', 'crossLow', 'slant'], s: [[[...loopUp(0.55), [0.55, 0]]]] },
  p5: { h: [0, 3], a: [5], f: ['ovalSmooth', 'ovalGap'], s: [[[[0.2, 3], [-0.32, 2.62], [-0.6, 1.6], [-0.48, 0.45], [0.08, 0], [0.62, 0.36], [0.8, 1.5], [0.62, 2.55], [0.2, 2.94], [-0.2, 2.6], [-0.36, 1.6], [-0.26, 0.5]]]] },
  p6: { h: [0, 3], a: [6], f: ['ovalSmooth', 'ovalGap'], s: [[[[0.3, 3], [0.08, 2.1], [-0.08, 1.1], [-0.04, 0.32], [0.24, 0], [0.52, 0.3], [0.58, 1.0], [0.46, 1.5], [0.28, 1.25], [0.18, 0.6]]]] },
  p7: { h: [0, 3], a: [7], f: ['ovalSmooth', 'loopWide'], s: [[[[0, 1], [0.12, 2.1], [0.45, 2.85], [0.74, 3], [0.8, 2.6], [0.58, 1.6], [0.3, 1.02], [0.1, 1.2], [0.12, 2.0], [0.42, 2.7], [0.86, 2.6], [0.98, 1.5], [0.86, 0.3], [0.7, 0]]]] },
  p8: { h: [0, 3], a: [8], f: ['slant', 'ovalSmooth'], s: [[[[0.35, 3], [0.22, 2.2], [0.18, 1.5], [0.22, 0.7], [0.08, 0.12], [-0.3, 0], [-0.72, 0.22], [-0.84, 0.72], [-0.48, 1.3], [0.1, 1.5]]]] },
  // group 1: i, u, w
  i: { h: [0, 2], a: [2, 1, 2], f: ['curveKind', 'slant', 'turns', 'dot'], s: [[rc(0, C), downUp(C, 2 * C)], dot(C)] },
  u: { h: [0, 1], a: [2, 1, 2, 1, 2], f: ['width', 'parallel', 'turns'], s: [[rc(0, C), downUp(C, C + S), downUp(C + S, 2 * C + S)]] },
  w: { h: [0, 1], a: [2, 1, 2, 1, 2, 2], f: ['width', 'heights', 'dotNoLoop'], s: [[rc(0, C), downUp(C, C + S), downUp(C + S, C + S + 0.45), flat(C + S + 0.45)]] },
  // group 2: n, m, x, v
  n: { h: [0, 1], a: [3, 1, 3, 1, 2], f: ['curveKind', 'heights', 'leaveBase', 'width'], s: [[hump(0, 0.5), [...hump(0.5, 0.5 + S, 0.2), ...downUp(0.5 + S, 0.5 + S + C).slice(3)]]] },
  m: { h: [0, 1], a: [3, 1, 3, 1, 3, 1, 2], f: ['curveKind', 'heights', 'parallel', 'turns'], s: [[hump(0, 0.5), hump(0.5, 0.5 + S), [...hump(0.5 + S, 0.5 + 2 * S, 0.2), ...downUp(0.5 + 2 * S, 0.5 + 2 * S + C).slice(3)]]] },
  x: { h: [0, 1], a: [3, 1, 2, 1], f: ['turns', 'crossUp'], up: true, s: [[[...hump(0, 0.5, 0.2), ...downUp(0.5, 0.5 + C).slice(3)]], [[[0.22, 0], [0.78, 1]]]] },
  v: { h: [0, 1], a: [3, 1, 2, 2], f: ['width', 'straight', 'dotNoLoop'], s: [[[...hump(0, 0.5, 0.2), ...downUp(0.5, 0.95).slice(3)], flat(0.95)]] },
  // group 3: o, a, e, c
  o: { h: [0, 1], a: [3, 3, 2, 2], f: ['width', 'loopTop', 'ovalOpen'], s: [[lc(0, 0.6), [[0.6, 1], [0.36, 0.86], [0.18, 0.46], [0.22, 0.1], [0.36, 0], [0.54, 0.1], [0.66, 0.5], [0.6, 1]], flat(0.6)]] },
  a: { h: [0, 1], a: [3, 3, 2, 1, 2], f: ['width', 'slant', 'ovalOpen', 'turns'], s: [[...ovalA(0.95), downUp(0.95, 0.95 + C)]] },
  e: { h: [0, 1], a: [2, 3, 2], f: ['loopWide', 'turns', 'crossLow', 'heights'], s: [[[[0, 0], [0.2, 0.12], [0.34, 0.33], [0.56, 0.68], [0.64, 0.92], [0.56, 1], [0.42, 0.94], [0.26, 0.68], [0.24, 0.44], [0.34, 0.33]], [[0.34, 0.33], [0.36, 0.08], [0.46, 0], [0.62, 0.06], [0.82, 0.42], [0.92, 0.8], [0.96, 1]]]] },
  c: { h: [0, 1], a: [2, 1, 2, 3, 2], f: ['width', 'heights', 'turns'], s: [[rc(0, 0.5, 0, 0.9), [[0.5, 0.9], [0.5, 0.74]], [[0.5, 0.74], [0.6, 0.72], [0.7, 0.84], [0.66, 0.98], [0.52, 1], [0.38, 0.9], [0.27, 0.6], [0.26, 0.24], [0.33, 0.04], [0.46, 0], [0.62, 0.06], [0.82, 0.42], [0.92, 0.8], [0.96, 1]]]] },
  // group 4: r, s
  r: { h: [0, 1.25], a: [2, 3, 1, 2], f: ['slant', 'dotNoLoop', 'shoulder'], s: [[rc(0, 0.55, 0, 1.25), [[0.55, 1.25], [0.72, 1.2], [0.88, 1.12]], downUp(0.88, 0.88 + C, 1.12)]] },
  s: { h: [0, 1.25], a: [2, 3, 2], f: ['slant', 'loopTop', 'width'], s: [[rc(0, 0.5, 0, 1.25), [[0.5, 1.25], [0.62, 0.92], [0.72, 0.5], [0.66, 0.14], [0.5, 0], [0.32, 0.04], [0.22, 0.2]], [[0.22, 0.2], [0.34, 0.04], [0.5, 0], [0.7, 0.1], [0.94, 0.5], [1.06, 1]]]] },
  // group 5: t, d, p, q
  t: { h: [0, 2], a: [2, 1, 2, 1], f: ['slant', 'retraceTop'], s: [[rc(0, 0.6, 0, 2), downUp(0.6, 0.6 + C, 2)], [[[0.27, 1.33], [1.27, 1.33]]]], bar: true },
  d: { h: [0, 2], a: [3, 3, 2, 1, 2], f: ['ovalOpen', 'retraceTop', 'straight'], s: [[lc(0, 0.95, 0, 1), [[0.95, 1], [0.71, 0.92], [0.5, 0.62], [0.43, 0.26], [0.51, 0.04], [0.65, 0], [0.81, 0.12], [0.91, 0.5], [0.95, 1], [0.95, 1.5], [0.95, 2]], downUp(0.95, 0.95 + C, 2)]] },
  p: { h: [-1.5, 2], a: [2, 1, 3, 1, 2], f: ['slant', 'retraceStem', 'parallel'], s: [[rc(0, 0.6, 0, 2), [[0.6, 2], [0.6, 0.5], [0.6, -1.5]], [[0.6, -1.5], [0.6, 0]], [...hump(0.6, 0.6 + S, 0.2), ...downUp(0.6 + S, 0.6 + S + C).slice(3)]]] },
  q: { h: [-1.5, 1], a: [3, 3, 2, 1, 2, 3], f: ['ovalOpen', 'slant', 'turns'], s: [[...ovalA(0.95), [[0.95, 1], [0.95, 0], [0.95, -1.3], [1.02, -1.5], [1.14, -1.5], [1.26, -1.25], [1.36, -0.5], [1.6, 0.35], [1.95, 1]]]] },
  // group 6, the loop letters: h, k, l, b, j, y, g, z, f
  h: { h: [0, 3], a: [4, 3, 1, 2], f: ['slant', 'loopWide', 'crossLow', 'parallel'], s: [[[...loopUp(0.55), [0.55, 0]], [...hump(0.55, 0.55 + S, 0.2), ...downUp(0.55 + S, 0.55 + S + C).slice(3)]]] },
  k: { h: [0, 3], a: [4, 3, 2, 1, 2], f: ['crossLow', 'loopWide', 'knot'], s: [[[...loopUp(0.55), [0.55, 0]], [[0.55, 0], [0.55, 0.5]], [[0.55, 0.5], [0.72, 1.0], [0.98, 1.25], [1.16, 1.15], [1.12, 0.92], [1.05, 0.8]], downUp(1.05, 1.05 + C, 0.8)]] },
  l: { h: [0, 3], a: [4, 2], f: ['slant', 'crossLow', 'loopWide', 'turns'], s: [[[...loopUp(0.55), ...downUp(0.55, 0.55 + C, 0.55).slice(1)]]] },
  b: { h: [0, 3], a: [4, 2, 2], f: ['loopWide', 'crossLow', 'dotNoLoop'], s: [[[...loopUp(0.55), ...downUp(0.55, 1.0, 0.55).slice(1)], flat(1.0)]] },
  j: { h: [-2, 2], a: [2, 4], f: ['curveKind', 'loopWide', 'crossLow', 'dot'], s: [[rc(0, C), loopDown(C)], dot(C)] },
  y: { h: [-2, 1], a: [3, 1, 2, 4], f: ['curveKind', 'width', 'heights', 'crossLow'], s: [[[...hump(0, 0.45, 0.2), ...downUp(0.45, 0.45 + S).slice(3)], loopDown(0.45 + S)]] },
  g: { h: [-2, 1], a: [3, 3, 2, 4], f: ['ovalOpen', 'loopWide', 'crossLow'], s: [[...ovalA(0.95), loopDown(0.95)]] },
  z: { h: [-2, 1], a: [3, 1, 4], f: ['turns', 'straight'], s: [[hump(0, 0.45), [[0.45, 0], [0.56, 0.12], [0.72, 0.14], [0.86, 0.02], [0.9, -0.3], [0.9, -1.2], [1.02, -1.78], [0.88, -2], [0.62, -1.8], [0.58, -0.9], [0.86, -0.08], [1.2, 0.45], [1.5, 1]]]] },
  f: { h: [-2, 3], a: [4, 4, 2], f: ['loopWide', 'straight', 'lowerLoop'], s: [[[...loopUp(0.55), [0.55, 0], [0.55, -1], [0.55, -1.75], [0.62, -1.96], [0.76, -1.98], [0.88, -1.7], [0.88, -0.9], [0.72, 0.1], [0.47, 0.56]], [[0.47, 0.56], [0.95, 0.72], [1.55, 1]]]] },
};
