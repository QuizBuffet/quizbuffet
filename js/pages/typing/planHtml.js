// The dark "Your plan" box under the deadline choices: the picked pace in one line, the time
// a day it takes at this device's speed (the default speed until it has one), and the button
// that starts the challenge (data-act="begin") or, for a started book, sets the new deadline
// (data-act="set"). Both carry data-pace and data-days.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { TYPING } from '../../data/typing.js';
import { fmtDur } from './fmtDur.js';

export function planHtml(ctx, o, date, { started = false, page = 1, focus = true } = {}) {
  const wpm = fmtNum(Math.round(ctx.store.wpm || TYPING.WPM_DEFAULT));
  const line = t('typ.planLine', { count: o.perDay, n: fmtNum(o.perDay), pace: t(`typ.pace.${o.id}`), date });
  return `<div class="typ-plan" aria-live="polite">
      <p class="typ-plan-k">${t('typ.planKick')}</p>
      <p class="typ-plan-line">${line}</p>
      <p class="typ-plan-note">${t(ctx.store.wpm ? 'typ.planTimeYours' : 'typ.planTime', { time: fmtDur(o.minutes), wpm })}</p>
      <button type="button" class="typ-plan-go" data-act="${started ? 'set' : 'begin'}" data-pace="${o.id}" data-days="${o.days}"${focus ? ' data-focus' : ''}>${started ? t('typ.setDeadline') : t('typ.beginPage', { page: fmtNum(page) })}</button>
    </div>`;
}
