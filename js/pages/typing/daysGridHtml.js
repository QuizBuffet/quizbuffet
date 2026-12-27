// "Your N days": one cell per day of a book's deadline with its day number, pages and date.
// Past days show the pages really typed (none: "missed"), today shows today's count and the
// word Today, later days show the pages planned (today's goal). Every state is also said in
// words for screen readers. A deadline over TYPING_DAYS.MAX days shows a window of
// TYPING_DAYS.WINDOW days around today, and the sub line says which.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { dayDate } from './dayDate.js';

const TYPING_DAYS = { MAX: 28, WINDOW: 14, BACK: 4 };

function cellHtml(st, s, today, d) {
  const typed = (st.log && st.log[d]) || 0;
  const state = d === today ? 'now' : d > today ? 'plan' : typed ? 'on' : 'off';
  const n = state === 'plan' ? s.goal : typed;
  const said = state === 'off' ? t('typ.daySr.off') : t(`typ.daySr.${state}`, { count: n, n: fmtNum(n) });
  return `<li class="typ-day typ-day-${state}"${state === 'now' ? ' aria-current="date"' : ''}>
        <span class="typ-day-k">${t('typ.dayK', { n: fmtNum(d - st.s + 1) })}</span>
        <span class="typ-day-n" aria-hidden="true">${fmtNum(n)}</span><span class="typ-sr">${said}</span>
        <span class="typ-day-d">${state === 'now' ? t('typ.dayToday') : fmtDate(dayDate(d), 'short')}</span>
      </li>`;
}

export function daysGridHtml(st, s, today) {
  const all = st.d <= TYPING_DAYS.MAX;
  const from = all ? st.s : Math.max(st.s, Math.min(today - TYPING_DAYS.BACK, s.due - TYPING_DAYS.WINDOW + 1));
  const count = all ? st.d : TYPING_DAYS.WINDOW;
  const days = Array.from({ length: count }, (_, i) => from + i);
  const due = t('typ.daysSub', { date: fmtDate(dayDate(s.due), 'short', undefined, { weekday: 'short' }) });
  const win = all ? '' : `${t('typ.daysWindow', { from: fmtNum(from - st.s + 1), to: fmtNum(from - st.s + count), days: fmtNum(st.d) })} `;
  return `<section class="typ-days" aria-labelledby="typ-days-h">
      <div class="typ-days-top"><h4 class="typ-days-h" id="typ-days-h">${t('typ.yourDays', { count: st.d, n: fmtNum(st.d) })}</h4>
      <p class="typ-days-sub">${win}${due}</p></div>
      <ol class="typ-days-grid">${days.map(d => cellHtml(st, s, today, d)).join('')}</ol>
    </section>`;
}
