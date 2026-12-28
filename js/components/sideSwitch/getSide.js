// The side this browser was last on: 'other' or 'tests' (localStorage qb_side, never sent anywhere).
export function getSide() {
  try { return localStorage.getItem('qb_side') === 'other' ? 'other' : 'tests'; } catch { return 'tests'; }
}
