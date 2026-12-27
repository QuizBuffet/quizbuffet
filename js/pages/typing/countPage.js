// Counts one typed page (a book page or the page of the day) toward the day streak, the total
// pages and the best page speed. Does not save: the caller does.
import { TYPING } from '../../data/typing.js';
import { typStreak } from './typStreak.js';

export function countPage(store, today, wpm) {
  store.dl = store.dl || {};
  store.dl[today] = (store.dl[today] || 0) + 1;
  for (const day of Object.keys(store.dl)) if (Number(day) < today - TYPING.LOG_DAYS) delete store.dl[day];
  store.tp = (store.tp || 0) + 1;
  if (wpm > (store.top || 0)) store.top = wpm;
  store.sb = typStreak(store, today).best;
}
