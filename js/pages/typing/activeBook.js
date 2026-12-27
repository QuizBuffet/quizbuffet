// The book to keep reading: the started, unfinished book with the soonest deadline, as
// { book, st, s (its bookStatus) }, or null when none is started.
import { bookStatus } from './bookStatus.js';

export function activeBook(books, store, today) {
  const rows = (books || []).map(book => ({ book, st: store.books[book.slug] }))
    .filter(r => r.st && !r.st.f)
    .map(r => ({ ...r, s: bookStatus(r.book, r.st, today) }));
  rows.sort((a, b) => a.s.due - b.s.due);
  return rows[0] || null;
}
