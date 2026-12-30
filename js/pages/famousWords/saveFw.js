// Stores the Famous American words record (see getFw).
export function saveFw(store) {
  try { localStorage.setItem('qb_words', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
