// Counts a finished book page: moves the bookmark, adds the page's characters, wrong keys and
// typing time, keeps the page's wrong keys (`le`, for "fewer than last page"), counts it for today (also toward the day streak, countPage.js), and marks the book finished after its last page. Returns
// true when that page finished the book.
import { TYPING } from '../../data/typing.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { countPage } from './countPage.js';
import { saveTyping } from './saveTyping.js';
import { bookAverages } from './bookAverages.js';
import { trackEvent } from '../../analytics/trackEvent.js';

export function recordPage(ctx, book, run, wpm) {
  const today = flashDay();
  const st = ctx.store.books[book.slug];
  st.p += 1;
  st.c += run.text.length;
  st.e += run.errors;
  st.le = run.errors;
  st.ms += run.ms;
  st.log = st.log || {};
  st.log[today] = (st.log[today] || 0) + 1;
  for (const day of Object.keys(st.log)) if (Number(day) < today - TYPING.LOG_DAYS) delete st.log[day];
  countPage(ctx.store, today, wpm);
  if (wpm > 0) ctx.store.wpm = ctx.store.wpm ? Math.round(ctx.store.wpm * 0.7 + wpm * 0.3) : wpm;
  const finished = st.p >= book.pages;
  if (finished) {
    st.f = today;
    trackEvent('typing_book_complete', { book: book.slug, pages: book.pages, days: today - (st.s0 || st.s) + 1, wpm: bookAverages(st).wpm, on_time: today <= st.s + st.d - 1 });
  }
  saveTyping(ctx.store);
  ctx.session.pages += 1;
  return finished;
}
