// Stores the Listen settings (see getListenPrefs.js).
export function saveListenPrefs(prefs) {
  try { localStorage.setItem('qb_listen', JSON.stringify(prefs)); } catch (_) {}
}
