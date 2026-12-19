// Class links made on this device, newest first: [{ id, title, url, n, at }]. Kept through the
// 90-day inactivity reset so a teacher can still add up a quiz made months ago.
export function getClassLinks() {
  try { return JSON.parse(localStorage.getItem('qb_class_links') || '[]'); } catch (_) { return []; }
}
