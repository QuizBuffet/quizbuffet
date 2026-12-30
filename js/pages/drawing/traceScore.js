// Scores a trace: coverage = share of the guide's points with ink within
// tol; on the guide = share of the ink within tol of the guide; direction = share of the pen's
// moves along the guide that go the right way. Strokes are lists of [x, y] in the same units as
// tol, the guide's points in their drawing order (sampleStroke.js). Generous on purpose.
function nearest(p, pts) {
  let best = Infinity; let at = -1;
  for (let i = 0; i < pts.length; i++) {
    const d = (pts[i][0] - p[0]) ** 2 + (pts[i][1] - p[1]) ** 2;
    if (d < best) { best = d; at = i; }
  }
  return { d: Math.sqrt(best), at };
}

export function traceScore(guide, ink, tol) {
  const g = guide.flatMap((st, s) => st.map(p => [p[0], p[1], s]));
  const all = ink.flat();
  if (!all.length || !g.length) return { score: 0, cov: 0, prec: 0, dir: 0 };
  const covered = g.filter(p => nearest(p, all).d <= tol).length;
  let near = 0; let fwd = 0; let back = 0;
  for (const st of ink) {
    let last = null;
    for (const p of st) {
      const n = nearest(p, g);
      if (n.d > tol) { last = null; continue; }
      near += 1;
      // where the letter goes over itself, follow the pen: of the guide points in reach, take the
      // one nearest the place the pen was just at on the same stroke
      if (last) {
        let best = Infinity;
        for (let i = 0; i < g.length; i++) {
          if (g[i][2] !== last.s || Math.hypot(g[i][0] - p[0], g[i][1] - p[1]) > tol) continue;
          const k = Math.abs(i - last.at - 1);
          if (k < best) { best = k; n.at = i; }
        }
      }
      const s = g[n.at][2];
      if (last && last.s === s && n.at !== last.at) { if (n.at > last.at) fwd += 1; else back += 1; }
      last = { s, at: n.at };
    }
  }
  const cov = covered / g.length;
  const prec = near / all.length;
  const dir = fwd + back ? fwd / (fwd + back) : 1;
  const score = Math.round(100 * cov * (0.5 + 0.5 * prec) * (0.3 + 0.7 * dir));
  return { score, cov, prec, dir };
}
