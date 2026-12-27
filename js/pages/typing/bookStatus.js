// Where a book challenge stands today. state: 'new' (no challenge), 'active', 'late' (the
// deadline day has passed) or 'done'. `due` is the last day of the deadline, `daysLeft` counts
// today, `goal` is today's pages: what was left this morning spread over the days left, so a
// missed day raises it and a big day lowers it.
export function bookStatus(book, st, today) {
  if (!st) return { state: 'new', page: 0, pct: 0 };
  const page = Math.min(st.p || 0, book.pages);
  const due = st.s + st.d - 1;
  if (st.f) return { state: 'done', page: book.pages, pct: 100, due, finished: st.f };
  const pct = page / book.pages * 100;
  const doneToday = (st.log && st.log[today]) || 0;
  if (today > due) return { state: 'late', page, pct, due, doneToday };
  const daysLeft = due - today + 1;
  return { state: 'active', page, pct, due, daysLeft, doneToday, goal: Math.ceil((book.pages - page + doneToday) / daysLeft) };
}
