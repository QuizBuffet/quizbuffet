// Home card 2: today's page goal for the book being read (a ring, pages to go, the minutes
// they take at this device's speed) and the best page speed so far.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { TYPING } from '../../data/typing.js';
import { pageMinutes } from './pageMinutes.js';
import { ringHtml } from './ringHtml.js';

export function goalCardHtml(store, cur) {
  const top = store.top ? `<p class="typ-hc-note">${t('typ.bestSpeed', { wpm: fmtNum(store.top) })}</p>` : '';
  let body = `<p class="typ-hc-lead">${t('typ.goalNone')}</p><p class="typ-hc-note">${t('typ.goalNoneText')}</p>`;
  if (cur && cur.s.state === 'late') body = `<p class="typ-hc-lead">${t('typ.cardLate')}</p><p class="typ-hc-note">${t('typ.goalLate')}</p>`;
  if (cur && cur.s.state === 'active') {
    const left = Math.max(0, cur.s.goal - cur.s.doneToday);
    const mins = Math.max(1, Math.round(pageMinutes(cur.book, left, store.wpm || TYPING.WPM_DEFAULT)));
    body = `<div class="typ-goal">${ringHtml(cur.s.doneToday, cur.s.goal)}
        <p class="typ-goal-t"><strong>${left ? t('typ.goalLeft', { count: left }) : t('typ.goalDone')}</strong>
        <span>${left ? t(store.wpm ? 'typ.goalMinsYours' : 'typ.goalMins', { count: mins }) : t('typ.goalAhead')}</span></p>
      </div>`;
  }
  return `<section class="typ-hc typ-hc-goal" aria-labelledby="typ-hc-goal">
      <h3 class="typ-hc-k" id="typ-hc-goal">${t('typ.goalTitle')}</h3>
      ${body}
      ${top}
    </section>`;
}
