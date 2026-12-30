// Stores the shorthand record (see getSh).
export function saveSh(store) {
  try { localStorage.setItem('qb_sh', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
