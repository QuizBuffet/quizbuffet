// Where an element sits on the standard 18-column table, computed from its atomic number alone:
// period (row 1 to 7), IUPAC group 1 to 18 (0 for the f-block, which has no group number), block
// (s, p, d, f), and the grid cell it is drawn in (row, col). Layout: lutetium (71) and lawrencium
// (103) in group 3 under yttrium; lanthanum to ytterbium (57 to 70) and actinium to nobelium (89
// to 102) are the f-block, drawn as rows 9 and 10 under columns 3 to 16. Helium is s-block, drawn
// over the noble gases in group 18.
const STARTS = [1, 3, 11, 19, 37, 55, 87, 119];

export function layoutOf(z) {
  let p = 1;
  while (z >= STARTS[p]) p += 1;
  const i = z - STARTS[p - 1];
  let g;
  let f = -1;
  if (p === 1) g = z === 1 ? 1 : 18;
  else if (p <= 3) g = i < 2 ? i + 1 : i + 11;
  else if (p <= 5) g = i + 1;
  else if (i < 2) g = i + 1;
  else if (i < 16) { g = 0; f = i - 2; }
  else g = i === 16 ? 3 : i - 13;
  const b = z === 2 || (g >= 1 && g <= 2) ? 's' : g === 0 ? 'f' : g <= 12 ? 'd' : 'p';
  return { g, p, b, row: g === 0 ? p + 3 : p, col: g === 0 ? f + 3 : g };
}
