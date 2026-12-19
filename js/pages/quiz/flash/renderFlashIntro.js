// Before a session: the deck counts, how flashcards work in four lines, and Start (every due
// card first, then new ones, FLASH.SESSION at most), or "all caught up" with when the next
// card comes back.
import { FLASH } from '../../../data/flashcards.js';
import { getFlashDeck } from '../../../storage/getFlashDeck.js';
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { flashDay } from './flashDay.js';
import { flashCounts } from './flashCounts.js';
import { flashCountsHtml } from './flashCountsHtml.js';
import { buildDeck } from './buildDeck.js';
import { caughtUpHtml } from './caughtUpHtml.js';
import { saveFlashSession } from './saveFlashSession.js';

export function renderFlashIntro(ctx) {
  const today = flashDay();
  const deck = getFlashDeck(ctx.cert);
  const keys = buildDeck(ctx.pool, deck, today, FLASH.SESSION);
  const c = flashCounts(ctx.pool, deck, today);
  ctx.setInfo('');
  const start = keys.length
    ? `<button type="button" class="flc-btn flc-main" id="flc-start">${t('flash.start', { count: keys.length, n: fmtNum(keys.length) })}</button>`
    : caughtUpHtml(c.next - today);
  ctx.root.innerHTML = `<div class="flc flc-intro">
    <h1 class="flc-h">${t('flash.title', { name: ctx.name })}</h1>
    ${flashCountsHtml(c)}
    <ul class="flc-how">
      <li>${t('flash.how1')}</li>
      <li>${t('flash.how2')}</li>
      <li>${t('flash.how3')}</li>
      <li>${t('flash.how4')}</li>
    </ul>
    ${start}
    <p class="flc-line"><a href="${modeLaunchUrl('practice', ctx.certSlug, ctx.domainSlug)}">${t('flash.practice')}</a></p>
  </div>`;
  const btn = ctx.root.querySelector('#flc-start');
  if (!btn) return;
  btn.addEventListener('click', () => {
    Object.assign(ctx.s, { status: 'play', keys, i: 0, flipped: false });
    saveFlashSession(ctx.s);
    ctx.show();
    ctx.root.querySelector('.flc-card')?.focus();
  });
  btn.focus();
}
