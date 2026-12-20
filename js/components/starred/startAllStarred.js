// Clears the cross-test starred session just before a "Practice all starred" link is followed,
// so it starts fresh from the current stars (a reload of the quiz URL resumes it instead).
import { clearQuizSession } from '../../state/clearQuizSession.js';
import { ALL_STARRED_KEY } from './allStarredKey.js';

export function startAllStarred() {
  try { clearQuizSession(ALL_STARRED_KEY); } catch (_) {}
}
