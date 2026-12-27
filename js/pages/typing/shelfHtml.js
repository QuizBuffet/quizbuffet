// The library: one card button per book, started books first (soonest deadline first), then
// the rest shortest first, finished ones last. Each card names the book, its author, its
// length and where its challenge stands, with a progress bar once started.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { typEsc } from './typEsc.js';
import { bookStatus } from './bookStatus.js';
import { cardStatusText } from './cardStatusText.js';
import { TYP_CHECK } from './typIcons.js';

const RANK = { late: 0, active: 0, new: 1, done: 2 };

export function shelfHtml(ctx) {
  const today = flashDay();
  const rows = ctx.books.map((book, i) => ({ book, i, s: bookStatus(book, ctx.store.books[book.slug], today) }))
    .sort((a, b) => RANK[a.s.state] - RANK[b.s.state] || (a.s.due || 0) - (b.s.due || 0) || a.i - b.i);
  return `<ul class="typ-shelf">${rows.map(({ book, i, s }) => `
    <li><button type="button" class="typ-card typ-hue${i % 4} typ-is-${s.state}" data-book="${book.slug}">
      <span class="typ-card-title"${book.lang ? ` lang="${book.lang}"` : ''}>${typEsc(book.title)}</span>
      <span class="typ-card-by">${typEsc(t('typ.by', { author: book.author }))}</span>
      <span class="typ-card-len">${t('typ.pagesN', { count: book.pages, n: fmtNum(book.pages) })}${book.lang ? ` · ${t(`typ.lang.${book.lang}`)}` : ''}</span>
      ${s.state === 'new' ? '' : `<span class="typ-bar" aria-hidden="true"><span style="width:${s.pct.toFixed(1)}%"></span></span>
      <span class="typ-card-at">${t('typ.cardActive', { page: fmtNum(s.page), pages: fmtNum(book.pages) })}</span>`}
      <span class="typ-card-state">${s.state === 'done' ? TYP_CHECK : ''}${typEsc(cardStatusText(s, today))}</span>
    </button></li>`).join('')}
  </ul>`;
}
