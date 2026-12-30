// Stores the knots progress (see getKn).
export function saveKn(store) {
  try { localStorage.setItem('qb_knots', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
