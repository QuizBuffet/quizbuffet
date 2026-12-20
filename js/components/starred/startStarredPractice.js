// Sets the practice session to the starred questions, just before the "Practice starred" link
// is followed: the same session keys as Review Flagged (renderDomainActions). On a domain page
// the domain quiz replays the ids as a retake; on a cert page the mixed quiz plays the
// "<domain>#<id>" keys as its saved order.
import { clearQuizSession } from '../../state/clearQuizSession.js';
import { getDomainProgress } from '../../storage/getDomainProgress.js';

export function startStarredPractice(certSlug, domainSlug, keys) {
  const key = `${certSlug}--${domainSlug || '__mix__'}`;
  try {
    clearQuizSession(key);
    if (domainSlug) {
      const prog = getDomainProgress(key);
      if (prog.completed) localStorage.setItem(`qb_${key}`, JSON.stringify({ answers: prog.answers, completed: false }));
      sessionStorage.setItem(`qbs_${key}`, JSON.stringify(keys.map(k => k.slice(k.indexOf('#') + 1))));
      sessionStorage.setItem(`qbs_${key}_retake`, '1');
    } else {
      sessionStorage.setItem(`qbs_${key}`, JSON.stringify(keys));
    }
  } catch (_) {}
}
