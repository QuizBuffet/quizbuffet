// Adds one practice answer's time (question shown to answer) to this tab's pace tally for the
// quiz, qbs_<key>_pace = [answers, seconds]. Gaps over 10 minutes count as idle and are skipped.
export function recordPace(sessionKey, seconds) {
  if (typeof seconds !== 'number' || seconds > 600) return;
  try {
    const key = `qbs_${sessionKey}_pace`;
    const [n, s] = JSON.parse(sessionStorage.getItem(key) || '[0,0]');
    sessionStorage.setItem(key, JSON.stringify([n + 1, s + seconds]));
  } catch (_) {}
}
