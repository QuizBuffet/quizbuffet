// Opens the next page of the current book as a typing run. If the page cannot be loaded the
// book screen says so and nothing is lost.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { loadBookPage } from './loadBookPage.js';
import { newRun } from './newRun.js';
import { renderTyp } from './renderTyp.js';

export async function openPage(ctx) {
  const book = ctx.books.find(b => b.slug === ctx.slug);
  const st = ctx.store.books[ctx.slug];
  if (!book || !st || st.f) return;
  ctx.err = false;
  try {
    const text = await loadBookPage(book.slug, st.p);
    ctx.run = newRun('page', text, { title: t('typ.runPage', { title: book.title, page: fmtNum(st.p + 1), pages: fmtNum(book.pages) }), lang: book.lang || '' });
    ctx.view = 'run';
    ctx.jump = true;
    renderTyp(ctx);
  } catch (_) {
    ctx.err = true;
    ctx.view = 'book';
    renderTyp(ctx, 'h');
  }
}
