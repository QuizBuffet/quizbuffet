// Writes the mental math progress (qb_mm), keeping only the latest 60 days of the day log.
export function saveMm(store) {
  const days = Object.keys(store.dl).map(Number).sort((a, b) => b - a);
  for (const d of days.slice(60)) delete store.dl[d];
  try { localStorage.setItem('qb_mm', JSON.stringify(store)); } catch (_) { /* storage full or blocked */ }
}
