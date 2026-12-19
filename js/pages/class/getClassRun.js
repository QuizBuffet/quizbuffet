// A class quiz run on this phone, by quiz ID: { res, chosen, pending, done, start, deadline, name,
// minutes, code, at }. Kept in localStorage so a reload or a closed tab resumes the same quiz.
export function getClassRun(id) {
  try { return JSON.parse(localStorage.getItem('qb_class') || '{}')[id] || null; } catch (_) { return null; }
}
