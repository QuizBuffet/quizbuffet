// The Word Scramble round of one scope from this tab's sessionStorage (qbs_scr_<scope>), or null.
export function getScrRun(scope) {
  try { return JSON.parse(sessionStorage.getItem(`qbs_scr_${scope}`)); } catch (_) { return null; }
}
