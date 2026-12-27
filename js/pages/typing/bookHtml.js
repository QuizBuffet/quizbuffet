// One book's screen. Not started (or Type it again): the deadline choices. Started: progress,
// the deadline, today's goal, speed and accuracy, the big "Type page N" button, Change the
// deadline and Start over (asked twice). Deadline passed: the same with a kind note and the
// deadline choices for the pages left. Finished: the finished block.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { typEsc } from './typEsc.js';
import { dayDate } from './dayDate.js';
import { bookStatus } from './bookStatus.js';
import { bookAverages } from './bookAverages.js';
import { paceHtml } from './paceHtml.js';
import { finishedHtml } from './finishedHtml.js';
import { TYP_BACK } from './typIcons.js';

function activeHtml(ctx, book, st, s, today) {
  const { wpm, acc } = bookAverages(st);
  const date = fmtDate(dayDate(s.due), 'short');
  const left = s.due - today;
  const due = s.state === 'late' ? t('typ.late', { date }) : left > 0 ? t('typ.due', { count: left, date }) : t('typ.dueToday');
  const goal = s.state === 'late' ? '' : s.doneToday >= s.goal
    ? `<p class="typ-today typ-today-done">${t('typ.todayDone', { done: s.doneToday })}</p>`
    : `<p class="typ-today">${t('typ.today', { done: s.doneToday, count: s.goal })}</p>`;
  const choosing = ctx.changing || s.state === 'late';
  return `<p class="typ-at">${t('typ.progress', { page: fmtNum(s.page), pages: fmtNum(book.pages), pct: fmtPct(Math.floor(s.pct)) })}</p>
    <div class="typ-bar typ-bar-big" role="progressbar" aria-valuemin="0" aria-valuemax="${book.pages}" aria-valuenow="${s.page}" aria-label="${typEsc(book.title)}"><span style="width:${s.pct.toFixed(1)}%"></span></div>
    <p class="typ-due${s.state === 'late' ? ' typ-due-late' : ''}">${due}</p>
    ${goal}
    ${st.c ? `<p class="typ-avg">${t('typ.stats', { wpm, acc: fmtPct(acc) })}</p>` : ''}
    <div class="typ-actions">
      <button type="button" class="typ-btn typ-btn-big" data-act="type" data-focus>${t('typ.typeNext', { page: fmtNum(s.page + 1) })}</button>
    </div>
    ${choosing ? paceHtml(ctx, book, book.pages - s.page) : ''}
    <div class="typ-actions typ-actions-low">
      ${choosing ? '' : `<button type="button" class="typ-btn2" data-act="change">${t('typ.changeDeadline')}</button>`}
      ${ctx.confirm
    ? `<span class="typ-ask" role="group" aria-label="${t('typ.restartAsk')}"><span>${t('typ.restartAsk')}</span>
        <button type="button" class="typ-btn2" data-act="restart-yes">${t('typ.yes')}</button>
        <button type="button" class="typ-btn2" data-act="restart-no">${t('typ.no')}</button></span>`
    : `<button type="button" class="typ-btn2" data-act="restart">${t('typ.restart')}</button>`}
    </div>`;
}

export function bookHtml(ctx) {
  const book = ctx.books.find(b => b.slug === ctx.slug);
  const st = ctx.store.books[book.slug];
  const today = flashDay();
  const s = bookStatus(book, st, today);
  const body = s.state === 'new' ? paceHtml(ctx, book, book.pages)
    : s.state === 'done' ? finishedHtml(book, st)
      : activeHtml(ctx, book, st, s, today);
  return `<div class="typ-book">
      <button type="button" class="typ-back" data-act="shelf">${TYP_BACK}${t('typ.back')}</button>
      <h3 class="typ-h" tabindex="-1"${book.lang ? ` lang="${book.lang}"` : ''}>${typEsc(book.title)}</h3>
      <p class="typ-by">${typEsc(t('typ.by', { author: book.author }))} · ${book.year} · ${t('typ.pagesN', { count: book.pages, n: fmtNum(book.pages) })}</p>
      ${book.lang ? `<p class="typ-by">${t(`typ.note.${book.lang}`)}</p>` : ''}
      ${ctx.err ? `<p class="typ-err" role="alert">${t('typ.loadFail')}</p>` : ''}
      ${body}
    </div>`;
}
