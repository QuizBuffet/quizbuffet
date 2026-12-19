// Persists a correct answer to localStorage so it's excluded from future sessions
import { getDomainProgress } from './getDomainProgress.js';
import { touchRecent } from './touchRecent.js';
import { markStudyDay } from './markStudyDay.js';

export function saveCorrectAnswer(domainSlug, questionId) {
  const { answers, completed } = getDomainProgress(domainSlug);
  answers[questionId] = true;
  localStorage.setItem(`qb_${domainSlug}`, JSON.stringify({ answers, completed }));
  touchRecent(domainSlug);
  markStudyDay();
}
