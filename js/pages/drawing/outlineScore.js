// Exercise II (Ruskin: copy an outline by eye, check it against a tracing, draw it with an even,
// slow line). model: the outline's points in order; ink: strokes of [x, y, ms]. The drawing is
// first moved and sized onto the model's box (copying by eye is about shape, not place), then
// scored like a trace with a wide reach; steady: how even the pen's speed was.
import { traceScore } from './traceScore.js';
import { spread } from './spread.js';

function box(pts) {
  const xs = pts.map(p => p[0]); const ys = pts.map(p => p[1]);
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
}

export function outlineScore(model, ink, tol) {
  const all = ink.flat();
  if (all.length < 4) return { score: 0, fit: 0, steady: 0 };
  const a = box(all); const b = box(model);
  const k = Math.min(b.w / (a.w || 1), b.h / (a.h || 1));
  const cx = a.x + a.w / 2; const cy = a.y + a.h / 2;
  const moved = ink.map(st => st.map(([x, y]) => [b.x + b.w / 2 + (x - cx) * k, b.y + b.h / 2 + (y - cy) * k]));
  const tr = traceScore([model], moved, tol);
  const speeds = [];
  for (const st of ink) for (let i = 1; i < st.length; i++) {
    const dt = st[i][2] - st[i - 1][2];
    if (dt > 0) speeds.push(Math.hypot(st[i][0] - st[i - 1][0], st[i][1] - st[i - 1][1]) / dt);
  }
  const steady = speeds.length > 3 ? 1 - Math.min(1, spread(speeds).cv / 1.5) : 0.5;
  // an outline may be drawn from any point and either way round, so direction does not count
  const fit = tr.cov * (0.5 + 0.5 * tr.prec);
  return { score: Math.round(100 * fit * (0.75 + 0.25 * steady)), fit, steady };
}
