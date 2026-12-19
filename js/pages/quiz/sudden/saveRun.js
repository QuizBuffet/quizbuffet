// Stores the run after every change (see getRun.js).
export function saveRun(run) {
  try { sessionStorage.setItem(`qbs_sd_${run.scope}`, JSON.stringify(run)); } catch (_) {}
}
