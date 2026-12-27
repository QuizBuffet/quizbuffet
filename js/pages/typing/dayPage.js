// The page of the day: one page of one English book, the same for everyone on the same calendar
// day (picked from the day number, so it needs no server). Returns { book, page } (page 0-based).
import { seededRandom } from '../daily/seededRandom.js';

export function dayPage(books, day) {
  const pool = books.filter(b => !b.lang);
  const rand = seededRandom(`typing-day-${day}`);
  const book = pool[Math.floor(rand() * pool.length)];
  return { book, page: Math.floor(rand() * book.pages) };
}
