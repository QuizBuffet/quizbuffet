// A Sudden Death miss goes into the existing review pile without touching practice progress:
// the question is flagged (domain page "Review Flagged", add only, never unflags) and counted
// as a miss for the domain's Weak Spots.
import { getFlaggedQuestions } from './getFlaggedQuestions.js';
import { incrementErrorCount } from './incrementErrorCount.js';

export function addToReview(storageKey, questionId) {
  try {
    const flags = getFlaggedQuestions(storageKey);
    if (!flags.includes(questionId)) {
      flags.push(questionId);
      localStorage.setItem(`qb_flags_${storageKey}`, JSON.stringify(flags));
    }
    incrementErrorCount(storageKey, questionId);
  } catch (_) {}
}
