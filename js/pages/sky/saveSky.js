// Stores the constellations record (see getSky).
export function saveSky(store) {
  try { localStorage.setItem('qb_sky', JSON.stringify(store)); } catch { /* private mode: nothing kept */ }
}
