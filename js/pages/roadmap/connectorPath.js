// SVG path data for an arrow from card a to card b (rects relative to the chart).
// Next row: a curve from the bottom of a to the top of b. Same line, side by side: a short
// straight join. Same line, further apart: an arc that dips under the row.
export function connectorPath(a, b) {
  const f = n => n.toFixed(1);
  if (b.top >= a.bottom - 1) {
    const y1 = a.bottom, y2 = b.top - 3, my = (y1 + y2) / 2;
    return `M${f(a.cx)} ${f(y1)} C${f(a.cx)} ${f(my)} ${f(b.cx)} ${f(my)} ${f(b.cx)} ${f(y2)}`;
  }
  if (Math.abs(a.cy - b.cy) < 4) {
    const right = b.cx > a.cx;
    const gap = right ? b.left - a.right : a.left - b.right;
    if (gap < 40) return right ? `M${f(a.right)} ${f(a.cy)} L${f(b.left - 3)} ${f(b.cy)}` : `M${f(a.left)} ${f(a.cy)} L${f(b.right + 3)} ${f(b.cy)}`;
    const dip = a.bottom + 30;
    return `M${f(a.cx)} ${f(a.bottom)} C${f(a.cx)} ${f(dip)} ${f(b.cx)} ${f(dip)} ${f(b.cx)} ${f(b.bottom + 3)}`;
  }
  return `M${f(a.cx)} ${f(a.top)} C${f(a.cx)} ${f(a.top - 30)} ${f(b.cx)} ${f(b.bottom + 30)} ${f(b.cx)} ${f(b.bottom + 3)}`;
}
