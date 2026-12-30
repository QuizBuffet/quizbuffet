// Counts today (local day) for the streak once a set, a challenge or the Daily 10 is finished.
import { flashDay } from '../quiz/flash/flashDay.js';
import { mmStreak } from './mmStreak.js';

export function recordDay(store) {
  const day = flashDay();
  store.dl[day] = 1;
  store.sb = mmStreak(store, day).best;
}
