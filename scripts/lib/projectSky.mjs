// Stereographic projection of one sky figure around its own centre (see "Constellations" in
// CLAUDE.md). North is up and east is to the LEFT, as the sky looks to someone facing it. Returns
// the figure's stars, the background stars brighter than SKY.BG_MAG inside its frame, and the
// centre (RA, Dec) used for the season. Pure math, no data of its own.
const RAD = Math.PI / 180;

function unit(ra, dec) {
  return [Math.cos(dec * RAD) * Math.cos(ra * RAD), Math.cos(dec * RAD) * Math.sin(ra * RAD), Math.sin(dec * RAD)];
}

// The centre: the mean direction of the figure's stars.
export function figureCentre(list) {
  const s = list.reduce((a, st) => { const u = unit(st.ra, st.dec); return [a[0] + u[0], a[1] + u[1], a[2] + u[2]]; }, [0, 0, 0]);
  const n = Math.hypot(...s);
  const ra = ((Math.atan2(s[1], s[0]) / RAD) + 360) % 360;
  return { ra, dec: Math.asin(s[2] / n) / RAD };
}

// x to the west (right), y to the south (down), in units of the projection plane.
export function project(ra, dec, c) {
  const d = dec * RAD, d0 = c.dec * RAD, h = (ra - c.ra) * RAD;
  const cosc = Math.sin(d0) * Math.sin(d) + Math.cos(d0) * Math.cos(d) * Math.cos(h);
  const k = 2 / (1 + cosc);
  const east = k * Math.cos(d) * Math.sin(h);
  const north = k * (Math.cos(d0) * Math.sin(d) - Math.sin(d0) * Math.cos(d) * Math.cos(h));
  return { x: -east, y: -north, cosc };
}

// Fits the figure into a W x H box with a margin; star radius grows with brightness.
export function layoutFigure(figStars, allStars, opts) {
  const { W, H, PAD, BG_MAG, R } = opts;
  const c = figureCentre(figStars);
  const pts = figStars.map(s => ({ s, ...project(s.ra, s.dec, c) }));
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const scale = Math.min((W - 2 * PAD) / Math.max(maxX - minX, 1e-6), (H - 2 * PAD) / Math.max(maxY - minY, 1e-6));
  const ox = W / 2 - scale * (minX + maxX) / 2, oy = H / 2 - scale * (minY + maxY) / 2;
  const radius = v => Math.round(Math.max(R.MIN, Math.min(R.MAX, R.A - R.B * v)) * 10) / 10;
  const place = (s, p) => [Math.round(ox + scale * p.x), Math.round(oy + scale * p.y), radius(s.v), s.hr];
  const stars = pts.map(p => place(p.s, p));
  const inFig = new Set(figStars.map(s => s.hr));
  const bg = [];
  for (const s of allStars) {
    if (inFig.has(s.hr) || s.v > BG_MAG) continue;
    const p = project(s.ra, s.dec, c);
    if (p.cosc < 0.5) continue;
    const q = place(s, p);
    if (q[0] >= 4 && q[0] <= W - 4 && q[1] >= 4 && q[1] <= H - 4) bg.push(q);
  }
  return { centre: c, stars, bg, scale };
}
