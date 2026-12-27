// The breadcrumb over a focused view (a book, a run or a result): each earlier step is a button
// that goes back there (data-act), the last one is where the visitor is.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { typEsc } from './typEsc.js';

const step = (act, text) => `<button type="button" data-act="${act}">${text}</button> <span aria-hidden="true">›</span>`;

export function crumbHtml(ctx) {
  const kind = ctx.view === 'run' ? ctx.run.kind : ctx.view === 'done' ? ctx.done.kind : 'book';
  const book = ctx.books && ctx.books.find(b => b.slug === ctx.slug);
  const title = book ? typEsc(book.title) : '';
  const st = book && ctx.store.books[book.slug];
  const lesson = ctx.view === 'run' ? ctx.run.lesson : ctx.done && ctx.done.lesson;
  const trail = {
    book: `${step('shelf', t('typ.crumbLib'))} <span>${title}</span>`,
    page: `${step('book', title)} <span>${t('typ.crumbPage', { n: fmtNum(st ? Math.min(book.pages, st.p + (ctx.view === 'run' ? 1 : 0)) : 1) })}</span>`,
    lesson: `${step('lessons', t('typ.lessonsTitle'))} <span>${t('typ.crumbLesson', { n: fmtNum((lesson || 0) + 1) })}</span>`,
    day: `<span>${t('typ.dayTitle')}</span>`,
    drill: `${book ? step('book', title) : ''} <span>${t('typ.crumbDrill')}</span>`,
    try: `<span>${t('typ.tryKicker')}</span>`,
  }[kind];
  return `<nav class="typ-crumb" aria-label="${t('typ.crumbAria')}">${step('home', t('typ.breadcrumb'))} ${trail}</nav>`;
}
