// The Sudden Death run for a scope (cert--__mix__ or cert--domain), kept in sessionStorage so
// a reload resumes the same question, hearts, and lifelines (no rerolling a hard question).
export function getRun(scope) {
  try { return JSON.parse(sessionStorage.getItem(`qbs_sd_${scope}`)) || null; } catch (_) { return null; }
}
