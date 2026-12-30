// Stores the 1917 Army test record (see getAt).
export function saveAt(store) {
  try { localStorage.setItem('qb_army', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
