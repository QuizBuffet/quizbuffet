// Stores the deck session after every change (see getFlashSession.js).
export function saveFlashSession(s) {
  try { sessionStorage.setItem(`qbs_flash_${s.scope}`, JSON.stringify(s)); } catch (_) {}
}
