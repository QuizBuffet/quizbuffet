// Board format: the tiles used since this phone last drew the board flip over (front with the
// points turns to the used back), so everyone sees which one was just played. The used state
// seen last time is kept on the root element.
export function markNewTiles(root, view) {
  if (view.phase !== 'board' || !view.board) return;
  const before = root._qbUsed;
  root._qbUsed = view.board.used.map(c => [...c]);
  if (!before) return;
  view.board.used.forEach((col, c) => col.forEach((used, r) => {
    if (used && !before[c]?.[r]) root.querySelector(`.party-cell.is-used[data-col="${c}"][data-row="${r}"]`)?.classList.add('just-used');
  }));
}
