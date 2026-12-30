// Stores the Morse record (see getMc).
export function saveMc(store) {
  try { localStorage.setItem('qb_morse', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
