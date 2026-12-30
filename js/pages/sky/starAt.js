// The figure star nearest to a click on the figure's SVG (in SVG units), or null when the click
// is far from every star.
export function starAt(svg, f, clientX, clientY) {
  const m = svg.getScreenCTM();
  if (!m) return null;
  const p = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
  let best = null, dist = Infinity;
  f.s.forEach(([x, y], i) => { const d = Math.hypot(x - p.x, y - p.y); if (d < dist) { dist = d; best = i; } });
  return dist <= 90 ? best : null;
}
