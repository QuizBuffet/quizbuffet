// The coloured cover card of a book's screen: title, author and year, pages and the typing
// time at the default speed. The hue is the book's place in the library (typ-hue0 to 3).
// `head` makes the title the screen's heading (the finished book, which has no other).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { TYPING } from '../../data/typing.js';
import { typEsc } from './typEsc.js';
import { pageMinutes } from './pageMinutes.js';
import { fmtDur } from './fmtDur.js';

export function coverHtml(ctx, book, head = false) {
  const hue = Math.max(0, ctx.books.indexOf(book)) % 4;
  const time = t('typ.about', { time: fmtDur(pageMinutes(book, book.pages, TYPING.WPM_DEFAULT)) });
  return `<div class="typ-cover typ-hue${hue}">
      <h3 class="typ-cover-t${head ? ' typ-h' : ''}"${head ? ' tabindex="-1"' : ''}${book.lang ? ` lang="${book.lang}"` : ''}>${typEsc(book.title)}</h3>
      <p class="typ-cover-by">${typEsc(book.author)} · ${book.year}</p>
      <p class="typ-cover-len">${t('typ.pagesN', { count: book.pages, n: fmtNum(book.pages) })} · ${time}</p>
    </div>`;
}
