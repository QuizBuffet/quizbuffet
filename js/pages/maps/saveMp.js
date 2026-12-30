// Stores the map game record (see getMp).
export function saveMp(store) {
  try { localStorage.setItem('qb_maps', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
