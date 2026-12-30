// The point at t (0 to 1) on a cubic curve [p0, c1, c2, p1].
export function curvePoint([a, b, c, d], t) {
  const u = 1 - t;
  const k0 = u * u * u; const k1 = 3 * u * u * t; const k2 = 3 * u * t * t; const k3 = t * t * t;
  return [k0 * a[0] + k1 * b[0] + k2 * c[0] + k3 * d[0], k0 * a[1] + k1 * b[1] + k2 * c[1] + k3 * d[1]];
}
