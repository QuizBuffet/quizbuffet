// A finished daily: its score goes into the history and the streak goes up by one when the
// last finished daily of this scope was the day before (else it restarts at 1). Kept through the
// 90-day inactivity reset (checkInactivityReset.js); the history keeps the latest 120 days.
import { prevUtcDay } from '../pages/daily/prevUtcDay.js';

export function recordDailyResult(scope, day, score, total) {
  try {
    const all = JSON.parse(localStorage.getItem('qb_daily')) || {};
    const s = all[scope] || {};
    if (s.last === day) return;
    s.streak = s.last === prevUtcDay(day) ? (s.streak || 0) + 1 : 1;
    s.best = Math.max(s.best || 0, s.streak);
    s.last = day;
    s.hist = Object.fromEntries(Object.entries({ ...(s.hist || {}), [day]: `${score}/${total}` }).sort().slice(-120));
    all[scope] = s;
    localStorage.setItem('qb_daily', JSON.stringify(all));
  } catch (_) {}
}
