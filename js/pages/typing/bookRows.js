// The library as rows { book, i (its place in the index, which fixes its cover colour), s (its
// bookStatus) }, filtered by language ('all' or a language code; English books have no `lang`)
// and sorted: started books first (soonest deadline first), then by `sort` ('short', 'long' or
// 'az'), finished books last.
import { bookStatus } from './bookStatus.js';

const RANK = { late: 0, active: 0, new: 1, done: 2 };
const BY = {
  short: (a, b) => a.book.pages - b.book.pages,
  long: (a, b) => b.book.pages - a.book.pages,
  az: (a, b) => a.book.title.replace(/^(The|A|An|Le|La|Les|L'|Un|Une) ?/i, '').localeCompare(b.book.title.replace(/^(The|A|An|Le|La|Les|L'|Un|Une) ?/i, '')),
};

export function bookRows(books, store, today, lang = 'all', sort = 'short') {
  return books.map((book, i) => ({ book, i, s: bookStatus(book, store.books[book.slug], today) }))
    .filter(r => lang === 'all' || (r.book.lang || 'en') === lang)
    .sort((a, b) => RANK[a.s.state] - RANK[b.s.state] || (a.s.due || 0) - (b.s.due || 0) || (BY[sort] || BY.short)(a, b) || a.i - b.i);
}
