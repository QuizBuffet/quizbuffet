// Stores the Word Scramble round (qbs_scr_<scope>) so a reload resumes the same term.
export function saveScrRun(s) {
  try { sessionStorage.setItem(`qbs_scr_${s.scope}`, JSON.stringify(s)); } catch (_) {}
}
