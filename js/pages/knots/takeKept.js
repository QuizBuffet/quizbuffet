// The lesson or quiz saved by keepKn before a reload, or null.
export function takeKept() {
  try { return JSON.parse(sessionStorage.getItem('qbs_knots') || 'null'); } catch { return null; }
}
