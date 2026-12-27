// Opens the page of the day as a typing run (dayPage.js picks it from today's date).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { dayPage } from './dayPage.js';
import { loadBookPage } from './loadBookPage.js';
import { newRun } from './newRun.js';
import { renderTyp } from './renderTyp.js';

export async function openDayPage(ctx) {
  if (!ctx.books) return;
  const day = flashDay();
  const { book, page } = dayPage(ctx.books, day);
  try {
    const text = await loadBookPage(book.slug, page);
    ctx.run = newRun('day', text, { day, title: t('typ.runDay', { title: book.title, page: fmtNum(page + 1) }), lang: '' });
    ctx.view = 'run';
    ctx.jump = true;
    renderTyp(ctx);
  } catch (_) {
    const el = document.querySelector('#typ-home [data-act="day"]');
    if (el) el.insertAdjacentHTML('afterend', `<p class="typ-hc-note" role="alert">${t('typ.loadFail')}</p>`);
  }
}
