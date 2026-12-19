// Before a party screen is redrawn: where each player's row sits and the score it shows, so
// animatePartyRows can slide rank changes and count the new scores up from the old ones.
export function snapPartyRows(root) {
  const snap = new Map();
  root.querySelectorAll('.party-player[data-pid]').forEach(li => {
    snap.set(li.dataset.pid, { top: li.getBoundingClientRect().top, score: Number(li.querySelector('.party-pscore')?.dataset.score || 0) });
  });
  return snap;
}
