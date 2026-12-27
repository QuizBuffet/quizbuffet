// The deadline choices for the pages still to type: one card per pace (Sprint, Steady, Easy)
// with the days, the finish date, the pages a day and the time a day, then the "Your plan"
// box for the picked one. A card only picks (data-pick, aria-pressed); the plan's button
// starts. Picked: ctx.pace when it is offered, else the middle choice.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { TYPING } from '../../data/typing.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { dayDate } from './dayDate.js';
import { fmtDur } from './fmtDur.js';
import { paceOptions } from './paceOptions.js';
import { planHtml } from './planHtml.js';

export function paceHtml(ctx, book, pagesLeft, opts = {}) {
  const today = flashDay();
  const list = paceOptions(book, pagesLeft, ctx.store.wpm || TYPING.WPM_DEFAULT);
  const picked = list.find(o => o.id === ctx.pace) || list[list.length === 3 ? 1 : 0];
  const dateOf = o => fmtDate(dayDate(today + o.days - 1), 'short', undefined, { weekday: 'short' });
  return `<div class="typ-paces" role="group" aria-label="${t('typ.pickPace')}">${list.map(o => `
      <button type="button" class="typ-pk typ-pk-${o.id}" data-pick="${o.id}" aria-pressed="${o === picked}">
        <span class="typ-pk-top"><span class="typ-pk-name">${t(`typ.pace.${o.id}`)}</span><span class="typ-pk-tag">${t(o === picked ? 'typ.tagPicked' : 'typ.tagPick')}</span></span>
        <span class="typ-pk-line">${t('typ.paceLine', { count: o.days, date: dateOf(o) })}</span>
        <span class="typ-pk-num"><span class="typ-pk-n">${fmtNum(o.perDay)}</span> <span class="typ-pk-u">${t('typ.pagesADay', { count: o.perDay })}</span></span>
        <span class="typ-pk-time">${t('typ.aboutADay', { time: fmtDur(o.minutes) })}</span>
      </button>`).join('')}
    </div>
    ${planHtml(ctx, picked, dateOf(picked), opts)}`;
}
