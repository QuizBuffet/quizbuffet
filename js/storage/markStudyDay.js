// Counts today toward the study streak (qb_study = { n, last, best, rest }): days are LOCAL
// calendar days (flashDay), one answered question a day keeps it. Studying the day after `last`
// adds one; after a gap of exactly one day the gap is the week's free rest day (allowed when no
// rest day was used in the 6 days before it) and the streak goes on; any other gap starts over
// at 1. Called on every practice answer and every counted Daily Challenge answer.
import { flashDay } from '../pages/quiz/flash/flashDay.js';
import { REST_EVERY } from './studyStreakRules.js';

export function markStudyDay(day = flashDay()) {
  try {
    const s = JSON.parse(localStorage.getItem('qb_study')) || {};
    if (s.last === day) return;
    const gap = s.last == null ? 0 : day - s.last;
    if (gap === 1) s.n = (s.n || 0) + 1;
    else if (gap === 2 && (s.rest == null || day - 1 - s.rest >= REST_EVERY)) { s.n = (s.n || 0) + 1; s.rest = day - 1; }
    else s.n = 1;
    s.last = day;
    s.best = Math.max(s.best || 0, s.n);
    localStorage.setItem('qb_study', JSON.stringify(s));
  } catch (_) {}
}
