// The streak card's week: TYPING.WEEK_BACK days before today, today and the days after, seven
// in all. A typed day carries a check, today a dashed ring until a page is typed, later days
// are faint. Each dot says its state in words for screen readers.
import { t } from '../../i18n/t.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { TYPING } from '../../data/typing.js';
import { dayDate } from './dayDate.js';
import { TYP_CHECK } from './typIcons.js';

export function weekHtml(store, today) {
  const dl = store.dl || {};
  const days = Array.from({ length: 7 }, (_, i) => today - TYPING.WEEK_BACK + i);
  return `<ol class="typ-week">${days.map(d => {
    const state = dl[d] ? 'on' : d === today ? 'now' : d > today ? 'later' : 'off';
    const name = fmtDate(dayDate(d), 'short', undefined, { weekday: 'short', month: undefined, day: undefined });
    return `<li class="typ-wd typ-wd-${state}"><span class="typ-wd-dot" aria-hidden="true">${state === 'on' ? TYP_CHECK : ''}</span><span class="typ-wd-name">${name}</span><span class="typ-sr">${t(`typ.wd.${state}`)}</span></li>`;
  }).join('')}</ol>`;
}
