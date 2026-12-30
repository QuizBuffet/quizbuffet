// Stores the chess lesson record (see getChess).
export function saveChess(store) {
  try { localStorage.setItem('qb_chess', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
