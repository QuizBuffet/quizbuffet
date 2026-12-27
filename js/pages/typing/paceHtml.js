// The deadline choices for a book: one button per pace (Sprint, Steady, Easy) saying the days,
// the finish date, the pages a day and the minutes a day at this device's speed (or the default
// speed until it has one).
import { t } from '../../i18n/t.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { TYPING } from '../../data/typing.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { dayDate } from './dayDate.js';
import { paceOptions } from './paceOptions.js';

export function paceHtml(ctx, book, pagesLeft) {
  const today = flashDay();
  const wpm = ctx.store.wpm || TYPING.WPM_DEFAULT;
  return `<p class="typ-sub">${t('typ.pickPace')}</p>
    <div class="typ-paces">${paceOptions(book, pagesLeft, wpm).map(o => `
      <button type="button" class="typ-pace" data-pace="${o.id}" data-days="${o.days}">
        <span class="typ-pace-name">${t(`typ.pace.${o.id}`)}</span>
        <span class="typ-pace-line">${t('typ.paceLine', { count: o.days, date: fmtDate(dayDate(today + o.days - 1), 'short') })}</span>
        <span class="typ-pace-line">${t('typ.pacePerDay', { count: o.perDay })}</span>
        <span class="typ-pace-note">${t(ctx.store.wpm ? 'typ.paceTimeYours' : 'typ.paceTime', { count: Math.max(1, Math.round(o.minutes)), wpm })}</span>
      </button>`).join('')}
    </div>`;
}
