// The four cards under the hero: streak, today's goal, keep reading, page of the day, under a
// heading that says which day of the streak is waiting. Drawn by the build with an empty store
// (today = null) and again by the browser with this device's progress.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { typStreak } from './typStreak.js';
import { activeBook } from './activeBook.js';
import { streakCardHtml } from './streakCardHtml.js';
import { goalCardHtml } from './goalCardHtml.js';
import { keepCardHtml } from './keepCardHtml.js';
import { dayCardHtml } from './dayCardHtml.js';

export function homeHtml(store, books, today) {
  const day = today === null ? flashDay() : today;
  const s = typStreak(store, day);
  const cur = activeBook(books, store, day);
  const head = s.today ? t('typ.deskDone', { n: fmtNum(s.n) }) : s.n || cur ? t('typ.deskBack', { n: fmtNum(s.n + 1) }) : t('typ.deskNew');
  return `<h2 class="typ-desk-h" id="desk">${head}</h2>
    <div class="typ-desk">
      ${streakCardHtml(store, day)}
      ${goalCardHtml(store, cur)}
      ${keepCardHtml(cur, day)}
      ${dayCardHtml(store, books, today)}
    </div>`;
}
