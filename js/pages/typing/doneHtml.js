// The screen after a run. A book page: its speed and accuracy, today's goal, Next page and Back
// to the book (the finished block instead after the last page). A lesson: passed or not (with
// the accuracy to aim for), Next lesson or Try again, and after the last lesson a way to the books.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { TYPING } from '../../data/typing.js';
import { lessonsFor } from './lessonsFor.js';
import { kbOf } from './kbOf.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { typEsc } from './typEsc.js';
import { bookStatus } from './bookStatus.js';
import { finishedHtml } from './finishedHtml.js';
import { lessonName } from './lessonName.js';
import { TYP_BACK } from './typIcons.js';

function pageDone(ctx, d) {
  const book = ctx.books.find(b => b.slug === ctx.slug);
  const st = ctx.store.books[book.slug];
  if (d.finished) return `<h3 class="typ-h" tabindex="-1">${typEsc(book.title)}</h3>${finishedHtml(book, st)}
    <div class="typ-actions typ-actions-low"><button type="button" class="typ-back" data-act="shelf">${TYP_BACK}${t('typ.back')}</button></div>`;
  const s = bookStatus(book, st, flashDay());
  const goal = s.state !== 'active' ? '' : s.doneToday >= s.goal
    ? `<p class="typ-today typ-today-done">${t('typ.todayDone', { done: s.doneToday })}</p>`
    : `<p class="typ-today">${t('typ.today', { done: s.doneToday, count: s.goal })}</p>`;
  return `<h3 class="typ-h" tabindex="-1">${t('typ.pageDone', { page: fmtNum(st.p) })}</h3>
    <p class="typ-result">${t('typ.result', { wpm: d.wpm, acc: fmtPct(d.acc) })}</p>${d.best >= TYPING.STREAK_SHOW ? `
    <p class="typ-by">${t('typ.bestStreak', { n: fmtNum(d.best) })}</p>` : ''}
    <p class="typ-at">${t('typ.progress', { page: fmtNum(s.page), pages: fmtNum(book.pages), pct: fmtPct(Math.floor(s.pct)) })}</p>
    <div class="typ-bar typ-bar-big" aria-hidden="true"><span style="width:${s.pct.toFixed(1)}%"></span></div>
    ${goal}
    <div class="typ-actions">
      <button type="button" class="typ-btn typ-btn-big" data-act="type" data-focus>${t('typ.nextPage')}</button>
      <button type="button" class="typ-btn2" data-act="book">${t('typ.backBook')}</button>
    </div>`;
}

function lessonDone(ctx, d) {
  const lessons = lessonsFor(kbOf(ctx));
  const last = d.lesson === lessons.length - 1;
  const note = !d.passed ? t('typ.lessonRetry', { acc: fmtPct(d.acc), pass: fmtPct(TYPING.PASS_ACC) })
    : last ? t('typ.lessonsEnd') : t('typ.lessonPass', { acc: fmtPct(d.acc) });
  const again = `<button type="button" class="typ-btn${d.passed ? '2' : ' typ-btn-big'}" data-lesson="${d.lesson}"${d.passed ? '' : ' data-focus'}>${t('typ.tryAgain')}</button>`;
  const next = !d.passed ? '' : last
    ? `<button type="button" class="typ-btn typ-btn-big" data-tab="books" data-focus>${t('typ.toBooks')}</button>`
    : `<button type="button" class="typ-btn typ-btn-big" data-lesson="${d.lesson + 1}" data-focus>${t('typ.nextLesson')}</button>`;
  return `<h3 class="typ-h" tabindex="-1">${t('typ.lessonDone')}</h3>
    <p class="typ-by" translate="no">${typEsc(lessonName(lessons[d.lesson]))}</p>
    <p class="typ-result">${t('typ.result', { wpm: d.wpm, acc: fmtPct(d.acc) })}</p>${d.best >= TYPING.STREAK_SHOW ? `
    <p class="typ-by">${t('typ.bestStreak', { n: fmtNum(d.best) })}</p>` : ''}
    <p class="typ-today${d.passed ? ' typ-today-done' : ''}">${note}</p>
    <div class="typ-actions">${next}${again}
      <button type="button" class="typ-btn2" data-act="lessons">${t('typ.backLessons')}</button>
    </div>`;
}

export function doneHtml(ctx) {
  return `<div class="typ-done">${ctx.done.kind === 'page' ? pageDone(ctx, ctx.done) : lessonDone(ctx, ctx.done)}</div>`;
}
