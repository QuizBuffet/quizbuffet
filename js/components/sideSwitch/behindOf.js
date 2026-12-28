// Every element the sections sit in, up to <html>: what shows where a section was.
export function behindOf(pieces) {
  const behind = new Set();
  for (const { el } of pieces) {
    for (let a = el.parentElement; a; a = a.parentElement) behind.add(a);
  }
  return behind;
}
