// Draws the page sections around the typing box from this device's progress: the home cards,
// the library (once the book list has loaded), the key lessons and the badges. Each has a mount
// the build already filled with the same markup for a new visitor, so nothing moves.
import { flashDay } from '../quiz/flash/flashDay.js';
import { kbOf } from './kbOf.js';
import { homeHtml } from './homeHtml.js';
import { booksHtml } from './booksHtml.js';
import { lessonsHtml } from './lessonsHtml.js';
import { badgesHtml } from './badgesHtml.js';

const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

export function renderSide(ctx, only = '') {
  const today = flashDay();
  ctx.day = today;
  const want = id => !only || only === id;
  if (ctx.books && want('home')) put('typ-home', homeHtml(ctx.store, ctx.books, today));
  if (ctx.books && want('books')) put('typ-books', booksHtml(ctx.books, ctx.store, today, { lang: ctx.store.lang, sort: ctx.store.sort, all: ctx.all }));
  if (want('lessons')) put('typ-lessons', lessonsHtml(ctx));
  if (want('badges')) put('typ-badges', badgesHtml(ctx.store, kbOf(ctx), today));
}
