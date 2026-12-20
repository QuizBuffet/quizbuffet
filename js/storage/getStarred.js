// Starred questions of one cert: localStorage qb_star_<cert> = ["<domain>#<id>", ...], oldest
// first. Kept through the 90-day inactivity reset (checkInactivityReset.js).
export function getStarred(cert) {
  try { return JSON.parse(localStorage.getItem(`qb_star_${cert}`)) || []; } catch (_) { return []; }
}
