// Stores the anatomy record (see getAn).
export function saveAn(store) {
  try { localStorage.setItem('qb_anatomy', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
