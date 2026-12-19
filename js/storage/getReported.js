// Question ids ("<cert>/<domain>#<id>") this browser already reported (localStorage qb_reported).
export function getReported() {
  try {
    const list = JSON.parse(localStorage.getItem('qb_reported') || '[]');
    return Array.isArray(list) ? list : [];
  } catch (_) { return []; }
}
