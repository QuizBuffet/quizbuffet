// Flashcard schedule for one cert: localStorage qb_flash_<cert> = { "<domain>#<id>": [box, dueDay] }
// (dueDay from flashDay.js). Only cards seen at least once are stored. Kept through the 90-day
// inactivity reset (checkInactivityReset.js).
export function getFlashDeck(cert) {
  try { return JSON.parse(localStorage.getItem(`qb_flash_${cert}`)) || {}; } catch (_) { return {}; }
}
