// Lifetime points: every right answer of every 1-minute challenge and Start round adds its points
// (store.pts). A player from before it existed starts from their best 1-minute score.
export function totalPts(store) {
  return store.pts ?? (store.best || 0);
}
