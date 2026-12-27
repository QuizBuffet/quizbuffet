// The goal card of a started book: the ring (pages typed today of today's goal), the day of
// the deadline and whether the book is on pace, the pages to go today with the minutes they
// take and what a page does to the streak, the big "Type page N" button, and the place in
// the book over a progress bar. After the deadline day it says so in place of a goal.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { TYPING } from '../../data/typing.js';
import { typEsc } from './typEsc.js';
import { dayDate } from './dayDate.js';
import { pageMinutes } from './pageMinutes.js';
import { typStreak } from './typStreak.js';
import { ringHtml } from './ringHtml.js';

function todayHtml(ctx, book, st, s, today) {
  const left = Math.max(0, s.goal - s.doneToday);
  const days = { day: fmtNum(Math.min(st.d, today - st.s + 1)), days: fmtNum(st.d) };
  const k = typStreak(ctx.store, today);
  const mins = Math.max(1, Math.round(pageMinutes(book, left, ctx.store.wpm || TYPING.WPM_DEFAULT)));
  const time = !left ? t('typ.goalAhead')
    : ctx.store.wpm ? t('typ.goalAboutYours', { count: mins }) : t('typ.goalAbout', { count: mins, wpm: fmtNum(TYPING.WPM_DEFAULT) });
  return `${ringHtml(s.doneToday, s.goal, t('typ.ofPages', { count: s.goal, n: fmtNum(s.goal) }))}
      <div class="typ-goalc-t">
        <p class="typ-kick">${t(s.goal <= Math.ceil(book.pages / st.d) ? 'typ.kickOn' : 'typ.kickBehind', days)}</p>
        <h3 class="typ-h" tabindex="-1">${left ? t('typ.goalLeftToday', { count: left, n: fmtNum(left) }) : t('typ.goalDoneToday')}</h3>
        <p class="typ-goalc-p">${time} ${k.today ? t('typ.goalStreakSafe') : t('typ.goalStreakTo', { count: k.n + 1 })}</p>`;
}

export function bookGoalHtml(ctx, book, st, s, today) {
  const late = s.state === 'late';
  const head = late
    ? `<div class="typ-goalc-t">
        <h3 class="typ-h" tabindex="-1">${t('typ.cardLate')}</h3>
        <p class="typ-goalc-p">${t('typ.late', { date: fmtDate(dayDate(s.due), 'short', undefined, { weekday: 'short' }) })}</p>`
    : todayHtml(ctx, book, st, s, today);
  return `<section class="typ-goalc${late ? ' typ-goalc-late' : ''}">
      ${head}
        ${ctx.err ? `<p class="typ-err" role="alert">${t('typ.loadFail')}</p>` : ''}
        <button type="button" class="typ-btn typ-btn-big" data-act="type" data-focus>${t('typ.typeNext', { page: fmtNum(s.page + 1) })}</button>
      </div>
      <div class="typ-goalc-at">
        <p class="typ-goalc-row"><span>${t('typ.cardActive', { page: fmtNum(s.page), pages: fmtNum(book.pages) })}</span><span>${t('typ.pctOfBook', { pct: fmtPct(Math.floor(s.pct)) })}</span></p>
        <div class="typ-bar typ-bar-big" role="progressbar" aria-valuemin="0" aria-valuemax="${book.pages}" aria-valuenow="${s.page}" aria-label="${typEsc(book.title)}"><span style="width:${s.pct.toFixed(1)}%"></span></div>
      </div>
    </section>`;
}
