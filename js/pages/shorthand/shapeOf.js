// The measurable shape of a pen path (any scale): start, stop, the straight start-to-stop line
// (chord), its length and angle (degrees, 0 = rightward, positive = upward on screen), the path's
// own length, its box, and the farthest swell off the chord as a share of the chord, signed by
// side: the cross product of the chord and the point (y down), so a swell above a rightward stroke
// is negative and one below it positive.
export function shapeOf(pts) {
  const a = pts[0], z = pts[pts.length - 1];
  const cx = z.x - a.x, cy = z.y - a.y;
  const chord = Math.hypot(cx, cy);
  let len = 0, dev = 0, minX = a.x, maxX = a.x, minY = a.y, maxY = a.y;
  for (let i = 1; i < pts.length; i++) {
    const q = pts[i];
    len += Math.hypot(q.x - pts[i - 1].x, q.y - pts[i - 1].y);
    minX = Math.min(minX, q.x); maxX = Math.max(maxX, q.x); minY = Math.min(minY, q.y); maxY = Math.max(maxY, q.y);
    if (chord > 0) {
      const d = (cx * (q.y - a.y) - cy * (q.x - a.x)) / chord;
      if (Math.abs(d) > Math.abs(dev)) dev = d;
    }
  }
  return {
    a, z, chord, len, w: maxX - minX, h: maxY - minY, box: { minX, maxX, minY, maxY },
    angle: Math.atan2(-cy, cx) * 180 / Math.PI,
    dev: chord > len * 0.05 ? dev / chord : 0,
  };
}
