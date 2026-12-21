// The deck session for a scope (cert--__mix__ or cert--domain) in sessionStorage, so a reload
// resumes the same card: { scope, status, keys, i, flipped, reviewed, knew, sent, round, score, combo, best, newBest }.
export function getFlashSession(scope) {
  try { return JSON.parse(sessionStorage.getItem(`qbs_flash_${scope}`)) || null; } catch (_) { return null; }
}
