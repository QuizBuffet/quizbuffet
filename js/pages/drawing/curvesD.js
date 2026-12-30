// An SVG path "d" for a stroke's cubic curves, through map(point) -> [x, y] in screen units.
export function curvesD(curves, map) {
  const f = p => map(p).map(v => Math.round(v * 10) / 10).join(' ');
  return curves.map((c, i) => `${i ? '' : `M${f(c[0])}`}C${f(c[1])} ${f(c[2])} ${f(c[3])}`).join('');
}
