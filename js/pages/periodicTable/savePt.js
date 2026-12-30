// Stores the periodic table record (see getPt).
export function savePt(store) {
  try { localStorage.setItem('qb_ptable', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
