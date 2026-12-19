// The deck session for a scope (cert--__mix__ or cert--domain) in sessionStorage, so a reload
// resumes the same card: { scope, status 'intro'|'play'|'done', keys, i, flipped, reviewed, knew, sent }.
export function getFlashSession(scope) {
  try { return JSON.parse(sessionStorage.getItem(`qbs_flash_${scope}`)) || null; } catch (_) { return null; }
}
