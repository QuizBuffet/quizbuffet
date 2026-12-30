// The marked part nearest to a point on the plate (x, y as shares of its width and height) and
// how far it is, as a share of the plate's shorter side. Measured in pixels, so a tall plate
// (the femur) is not stretched.
export function nearestSpot(plate, x, y) {
  let best = null;
  let dist = Infinity;
  for (const [id, [sx, sy]] of Object.entries(plate.spots)) {
    const d = Math.hypot((sx - x) * plate.w, (sy - y) * plate.h);
    if (d < dist) { dist = d; best = id; }
  }
  return { id: best, dist: dist / Math.min(plate.w, plate.h) };
}
