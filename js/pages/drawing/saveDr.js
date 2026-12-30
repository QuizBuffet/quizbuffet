// Saves the drawing and cursive progress (getDr.js has the shape).
export function saveDr(store) {
  try { localStorage.setItem('qb_draw', JSON.stringify(store)); } catch { /* storage full or off */ }
}
