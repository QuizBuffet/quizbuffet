// The study streak as the home page shows it: { n, done (studied today), alive, ended (a streak
// of 2+ days that is now over), rest (today is the free rest day: still alive, but only if they
// study today), milestone (the largest of 7/30/100 reached), best }. null before the first day.
import { flashDay } from '../pages/quiz/flash/flashDay.js';
import { REST_EVERY, STREAK_MILESTONES } from './studyStreakRules.js';

export function getStudyStreak(today = flashDay()) {
  let s;
  try { s = JSON.parse(localStorage.getItem('qb_study')); } catch (_) { s = null; }
  if (!s || s.last == null || !s.n) return null;
  const gap = today - s.last;
  const restFree = s.rest == null || today - 1 - s.rest >= REST_EVERY;
  const alive = gap <= 1 || (gap === 2 && restFree);
  const n = alive ? s.n : 0;
  return {
    n, done: gap <= 0, alive, rest: gap === 2 && alive,
    ended: !alive && s.n >= 2 ? s.n : 0,
    milestone: [...STREAK_MILESTONES].reverse().find(m => n >= m) || 0,
    best: s.best || s.n,
  };
}
