// A smooth SVG path through points [x0, y0, x1, y1, ...] (Catmull-Rom turned into cubic Beziers),
// from point index a to point index b. Any range of one rope has exactly the same curve as the
// whole rope, so a piece redrawn on top (a crossing that goes over) lines up with no seam.
const r = n => Math.round(n * 10) / 10;

export function smoothPath(p, a = 0, b = p.length / 2 - 1) {
  const n = p.length / 2;
  const pt = i => { const k = Math.max(0, Math.min(n - 1, i)); return [p[2 * k], p[2 * k + 1]]; };
  let d = `M${r(pt(a)[0])} ${r(pt(a)[1])}`;
  for (let i = a; i < b; i++) {
    const [x0, y0] = pt(i - 1), [x1, y1] = pt(i), [x2, y2] = pt(i + 1), [x3, y3] = pt(i + 2);
    d += `C${r(x1 + (x2 - x0) / 6)} ${r(y1 + (y2 - y0) / 6)} ${r(x2 - (x3 - x1) / 6)} ${r(y2 - (y3 - y1) / 6)} ${r(x2)} ${r(y2)}`;
  }
  return d;
}
