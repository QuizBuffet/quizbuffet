// Writes the typing progress (qb_typing).
export function saveTyping(store) {
  try { localStorage.setItem('qb_typing', JSON.stringify(store)); } catch (_) { /* storage full or blocked */ }
}
