// The "Pick a book" library: the language filter and the sort order, how many books show, the
// book cards (the first TYPING.SHELF_FIRST until "See all"), the six biggest books, and the
// See all or Show fewer button. `view` = { lang, sort, all }. Drawn by the build with an empty
// store and again by the browser.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { TYPING } from '../../data/typing.js';
import { bookRows } from './bookRows.js';
import { bookCardHtml } from './bookCardHtml.js';
import { bigBooksHtml } from './bigBooksHtml.js';
import { segHtml } from './segHtml.js';

export const TYP_SORTS = ['short', 'long', 'az'];

export function booksHtml(books, store, today, view) {
  const langs = ['all', ...new Set(books.map(b => b.lang || 'en'))];
  const lang = langs.includes(view.lang) ? view.lang : 'all';
  const sort = TYP_SORTS.includes(view.sort) ? view.sort : 'short';
  const rows = bookRows(books, store, today, lang, sort);
  const more = rows.length > TYPING.SHELF_FIRST;
  const shown = view.all || !more ? rows : rows.slice(0, TYPING.SHELF_FIRST);
  return `<div class="typ-tools">
      ${langs.length > 2 ? segHtml(t('typ.filterLang'), 'lang', langs.map(id => [id, t(`typ.lang.${id}`)]), lang) : ''}
      ${segHtml(t('typ.sortLabel'), 'sort', TYP_SORTS.map(id => [id, t(`typ.sort.${id}`)]), sort)}
    </div>
    <p class="typ-count" role="status">${t('typ.showing', { shown: fmtNum(shown.length), count: rows.length, n: fmtNum(rows.length) })}</p>
    <ul class="typ-shelf">${shown.map(r => bookCardHtml(r, today)).join('')}
    </ul>
    ${more && !view.all ? bigBooksHtml(rows) : ''}
    ${more ? `<p class="typ-more"><button type="button" class="typ-btn" data-act="${view.all ? 'fewer' : 'all'}">${view.all ? t('typ.fewer') : t('typ.seeAll', { n: fmtNum(rows.length) })}</button></p>` : ''}`;
}
