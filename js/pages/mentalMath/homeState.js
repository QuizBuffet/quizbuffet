// What the home view needs, from the store and today's dates.
import { fmtDate } from '../../i18n/fmtDate.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { etDay } from './etDay.js';
import { mmStreak } from './mmStreak.js';
import { untilEt } from './untilEt.js';

export function homeState(store, ready) {
  const day = etDay();
  return {
    ready, play: store.play || null, lessons: store.lessons, best: store.best || 0, bestRight: store.bestRight || 0, bd: store.bd,
    streak: mmStreak(store, flashDay()),
    daily: store.dd && store.dd.d === day ? store.dd : null,
    dateText: fmtDate(`${day}T12:00:00Z`, 'long', undefined, { timeZone: 'UTC' }),
    untilEt: untilEt(),
  };
}
