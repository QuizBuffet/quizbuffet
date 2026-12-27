// Result screen card: today's goal for the book (a ring, the pages to go and the minutes they
// take at this device's speed, or the goal-done wording); when the deadline has passed, how
// far the book is instead.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { TYPING } from '../../data/typing.js';
import { pageMinutes } from './pageMinutes.js';
import { ringHtml } from './ringHtml.js';

export function doneGoalHtml(book, s, store) {
  if (s.state !== 'active') {
    return `<div class="typ-cc typ-cc-goal">
      <p class="typ-cc-k">${t('typ.ccBook')}</p>
      <p class="typ-cc-big">${t('typ.progress', { page: fmtNum(s.page), pages: fmtNum(book.pages), pct: fmtPct(Math.floor(s.pct)) })}</p>
      <div class="typ-cc-bar" aria-hidden="true"><span style="width:${s.pct.toFixed(1)}%"></span></div>${s.state === 'late' ? `
      <p class="typ-cc-note">${t('typ.goalLate')}</p>` : ''}
    </div>`;
  }
  const left = Math.max(0, s.goal - s.doneToday);
  const mins = Math.max(1, Math.round(pageMinutes(book, left, store.wpm || TYPING.WPM_DEFAULT)));
  return `<div class="typ-cc typ-cc-goal typ-cc-row">${ringHtml(s.doneToday, s.goal)}
      <div>
        <p class="typ-cc-k">${t('typ.goalTitle')}</p>
        <p class="typ-cc-big">${left ? t('typ.goalLeft', { count: left }) : t('typ.goalDone')}</p>
        <p class="typ-cc-note">${left ? t(store.wpm ? 'typ.goalMinsYours' : 'typ.goalMins', { count: mins }) : t('typ.goalAhead')}</p>
      </div>
    </div>`;
}
