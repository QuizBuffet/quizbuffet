// Stores the piano record (see getPn).
export function savePn(store) {
  try { localStorage.setItem('qb_piano', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
