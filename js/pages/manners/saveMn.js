// Stores the "Is this rude?" record (see getMn).
export function saveMn(store) {
  try { localStorage.setItem('qb_manners', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
