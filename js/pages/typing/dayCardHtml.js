// Home card 4: the page of the day (one page everyone types on the same date; it counts toward
// the streak). `today` is null in the build, which cannot know the visitor's date: the card
// then keeps its lines without the book and the clock.
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { TYPING } from '../../data/typing.js';
import { typEsc } from './typEsc.js';
import { dayPage } from './dayPage.js';
import { pageMinutes } from './pageMinutes.js';
import { untilMidnight } from './untilMidnight.js';
import { fmtDur } from './fmtDur.js';

export function dayCardHtml(store, books, today) {
  const live = today !== null && books;
  const pick = live ? dayPage(books, today) : null;
  const done = live && store.pd && store.pd.d === today ? store.pd : null;
  const from = pick ? t('typ.dayFrom', { title: `<strong>${typEsc(pick.book.title)}</strong>`, time: t('typ.about', { time: fmtDur(pageMinutes(pick.book, 1, store.wpm || TYPING.WPM_DEFAULT)) }) }) : '&nbsp;';
  return `<section class="typ-hc typ-hc-day" aria-labelledby="typ-hc-day">
      <h3 class="typ-hc-k" id="typ-hc-day">${t('typ.dayTitle')}</h3>
      <p class="typ-hc-title">${t('typ.dayHead')}</p>
      <p class="typ-hc-sub">${from}</p>
      <p class="typ-hc-note">${done ? t('typ.dayDone', { wpm: done.w, acc: fmtPct(done.a) }) : t('typ.dayCounts')} ${live ? t('typ.dayNext', { time: `<span data-clock>${untilMidnight()}</span>` }) : ''}</p>
      ${done ? '' : `<button type="button" class="typ-hc-btn" data-act="day"${live ? '' : ' disabled'}>${t('typ.dayGo')}</button>`}
    </section>`;
}
