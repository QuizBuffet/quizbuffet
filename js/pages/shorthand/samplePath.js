// Points along a form, in units, from where the pen starts to where it stops: a cubic or a line is
// sampled evenly in t, a circle goes once round (clockwise on screen) from its left side, a dot is
// one point. The SVG drawing, the stroke checks and the write-it judge all use these points.
export function samplePath(g, n = 48) {
  const p = g.p || [0, 0];
  if (g.kind === 'dot') return [{ x: p[0], y: p[1] }];
  if (g.kind === 'circle') {
    const a = (g.tilt || 0) * Math.PI / 180, out = [];
    for (let i = 0; i <= n; i++) {
      const u = Math.PI + (2 * Math.PI * i) / n;
      const x = g.rx * Math.cos(u), y = g.ry * Math.sin(u);
      out.push({ x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) });
    }
    return out;
  }
  if (g.kind === 'line') {
    return Array.from({ length: n + 1 }, (_, i) => ({ x: p[0] + (p[2] - p[0]) * i / n, y: p[1] + (p[3] - p[1]) * i / n }));
  }
  const out = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n, r = 1 - s;
    const a = r * r * r, b = 3 * r * r * s, c = 3 * r * s * s, d = s * s * s;
    out.push({ x: a * p[0] + b * p[2] + c * p[4] + d * p[6], y: a * p[1] + b * p[3] + c * p[5] + d * p[7] });
  }
  return out;
}
