// Keys during a Sudden Death question: 1 to 4 or A to D pick the 1st to 4th answer tile
// (Enter for Start and Next is the shared quiz keyboard's #next-btn). Typing in a box, the
// Report control and the exit dialog never pick an answer.
const INDEX = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };

export function sdbKeys(e) {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target.closest?.('input, textarea, select, dialog, [contenteditable], .rq')) return;
  const i = INDEX[e.key.toLowerCase()];
  if (i === undefined) return;
  const tile = document.querySelectorAll('.sdb-tile')[i];
  if (tile && !tile.disabled) { e.preventDefault(); tile.click(); }
}
