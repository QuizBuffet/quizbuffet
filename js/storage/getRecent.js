// The tests practiced last, newest first (see touchRecent.js).
export function getRecent() {
  try {
    const list = JSON.parse(localStorage.getItem('qb_recent'));
    return Array.isArray(list) ? list.filter(r => r && r.c && r.d) : [];
  } catch (_) { return []; }
}
