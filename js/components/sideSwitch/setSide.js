// Remembers the side in this browser only.
export function setSide(side) {
  try { localStorage.setItem('qb_side', side); } catch {}
}
