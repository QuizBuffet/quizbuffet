// Streak and history of one daily from qb_daily: { streak, best, last, hist: { day: 'score/total' } }.
// streak is the live one: 0 once a whole UTC day has passed without finishing this daily.
import { prevUtcDay } from '../pages/daily/prevUtcDay.js';

export function getDailyStats(scope, today) {
  let s = {};
  try { s = (JSON.parse(localStorage.getItem('qb_daily')) || {})[scope] || {}; } catch (_) {}
  const alive = s.last === today || s.last === prevUtcDay(today);
  return { streak: alive ? s.streak || 0 : 0, best: s.best || 0, last: s.last || '', hist: s.hist || {} };
}
