// What the home view needs, from the store and today's dates.
import { fmtDate } from '../../i18n/fmtDate.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { etDay } from './etDay.js';
import { mmStreak } from './mmStreak.js';
import { untilEt } from './untilEt.js';
import { totalPts } from './totalPts.js';

export function homeState(store, ready) {
  const day = etDay();
  return {
    ready, play: store.play ? { ...store.play, lv: Math.max(store.play.lv, store.play.peak || store.hl || 0) } : null, lastLv: store.play ? 0 : store.lastLv || 0, lessons: store.lessons, best: store.best || 0, bestRight: store.bestRight || 0, pts: totalPts(store), pb: store.pb || 0, pbr: store.pbr || 0, hl: Math.max(store.hl || 0, store.play ? Math.max(store.play.lv, store.play.peak || 0) : 0), bd: store.bd,
    streak: mmStreak(store, flashDay()),
    daily: store.dd && store.dd.d === day ? store.dd : null,
    dateText: fmtDate(`${day}T12:00:00Z`, 'long', undefined, { timeZone: 'UTC' }),
    untilEt: untilEt(),
  };
}
