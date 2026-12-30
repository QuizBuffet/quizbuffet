// Stores the flag quiz record (see getFq).
export function saveFq(store) {
  try { localStorage.setItem('qb_wflags', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
