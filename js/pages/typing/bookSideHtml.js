// Under the cover of a started book: the Streak tile (days in a row, and what today does to
// it), the Best speed tile (left out until a page has set one), Change the deadline (hidden
// while the deadline choices show), Start this book over (asked twice) and the keyboard choice.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { typStreak } from './typStreak.js';
import { kbPickHtml } from './kbPickHtml.js';

export function bookSideHtml(ctx, today, choosing) {
  const k = typStreak(ctx.store, today);
  const top = ctx.store.top;
  return `<div class="typ-tiles">
      <p class="typ-tile"><span class="typ-tile-k">${t('typ.tileStreak')}</span><strong class="typ-tile-n">${t('typ.daysN', { count: k.n })}</strong><span class="typ-tile-s">${k.today ? t('typ.streakSafe') : t('typ.streakNext', { n: fmtNum(k.n + 1) })}</span></p>
      ${top ? `<p class="typ-tile"><span class="typ-tile-k">${t('typ.tileSpeed')}</span><strong class="typ-tile-n">${fmtNum(top)}</strong><span class="typ-tile-s">${t('typ.wpmUnit')}</span></p>` : ''}
    </div>
    <div class="typ-bp-acts">
      ${choosing ? '' : `<button type="button" class="typ-btn2" data-act="change">${t('typ.changeDeadline')}</button>`}
      ${ctx.confirm
    ? `<span class="typ-ask" role="group" aria-label="${t('typ.restartAsk')}"><span>${t('typ.restartAsk')}</span>
        <button type="button" class="typ-btn2" data-act="restart-yes">${t('typ.yes')}</button>
        <button type="button" class="typ-btn2" data-act="restart-no">${t('typ.no')}</button></span>`
    : `<button type="button" class="typ-btn2" data-act="restart">${t('typ.restart')}</button>`}
    </div>
    ${kbPickHtml(ctx)}`;
}
