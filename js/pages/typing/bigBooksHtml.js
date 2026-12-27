// "Want a long one?": the TYPING.BIG longest books of the list shown, each with a bar of its
// size next to the longest. Each name is the button that opens the book.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { TYPING } from '../../data/typing.js';
import { typEsc } from './typEsc.js';
import { pageMinutes } from './pageMinutes.js';
import { fmtDur } from './fmtDur.js';

export function bigBooksHtml(rows) {
  const big = [...rows].sort((a, b) => b.book.pages - a.book.pages).slice(0, TYPING.BIG);
  const max = big[0].book.pages;
  return `<section class="typ-big" aria-labelledby="typ-big-h">
      <h3 class="typ-big-h" id="typ-big-h">${t('typ.bigTitle', { n: big.length })}</h3>
      <p class="typ-big-sub">${typEsc(t('typ.bigSub', { title: big[0].book.title }))}</p>
      <ul class="typ-big-list">${big.map(({ book, i }) => `
        <li class="typ-hue${i % 4}">
          <button type="button" class="typ-big-go" data-book="${book.slug}"><span class="typ-big-t"${book.lang ? ` lang="${book.lang}"` : ''}>${typEsc(book.title)}</span> <span class="typ-big-by">${typEsc(t('typ.by', { author: book.author }))}</span></button>
          <span class="typ-big-n"><strong>${t('typ.pagesN', { count: book.pages, n: fmtNum(book.pages) })}</strong> · ${t('typ.about', { time: fmtDur(pageMinutes(book, book.pages, TYPING.WPM_DEFAULT)) })}</span>
          <span class="typ-big-bar" aria-hidden="true"><span style="width:${(book.pages / max * 100).toFixed(1)}%"></span></span>
        </li>`).join('')}
      </ul>
    </section>`;
}
