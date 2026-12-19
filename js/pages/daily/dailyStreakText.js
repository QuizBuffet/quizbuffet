// The streak line for a daily: current streak and best, or how to start one.
import { getDailyStats } from '../../storage/getDailyStats.js';
import { utcDay } from './utcDay.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { t } from '../../i18n/t.js';

export function dailyStreakText(scope) {
  const s = getDailyStats(scope, utcDay());
  if (s.streak) return t('daily.streak', { count: s.streak, n: fmtNum(s.streak), best: fmtNum(s.best) });
  return s.best ? t('daily.streakNone', { best: fmtNum(s.best) }) : t('daily.noStreak');
}
