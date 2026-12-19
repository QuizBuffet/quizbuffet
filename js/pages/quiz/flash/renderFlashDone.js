// Round done: how many cards were gone through and known, the deck counts now, Next round
// (straight into the next due and new cards, when there are any) and Back to the test.
import { FLASH } from '../../../data/flashcards.js';
import { getFlashDeck } from '../../../storage/getFlashDeck.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { flashDay } from './flashDay.js';
import { flashCounts } from './flashCounts.js';
import { flashCountsHtml } from './flashCountsHtml.js';
import { buildDeck } from './buildDeck.js';
import { caughtUpHtml } from './caughtUpHtml.js';
import { newFlashSession } from './newFlashSession.js';
import { saveFlashSession } from './saveFlashSession.js';

export function renderFlashDone(ctx) {
  const { s } = ctx;
  const today = flashDay();
  const deck = getFlashDeck(ctx.cert);
  const keys = buildDeck(ctx.pool, deck, today, FLASH.SESSION);
  const c = flashCounts(ctx.pool, deck, today);
  ctx.setInfo('');
  const more = keys.length
    ? `<button type="button" class="flc-btn flc-main" id="flc-again">${t('flash.again', { count: keys.length, n: fmtNum(keys.length) })}</button>`
    : caughtUpHtml(c.next - today);
  ctx.root.innerHTML = `<div class="flc flc-done">
    <h1 class="flc-h">${t('flash.done')}</h1>
    <p class="flc-line flc-strong">${t('flash.doneLine', { count: s.reviewed, n: fmtNum(s.reviewed), knew: fmtNum(s.knew) })}</p>
    ${flashCountsHtml(c)}
    ${more}
    <a class="flc-btn" href="${ctx.backLink}">${t('flash.back')}</a>
  </div>`;
  const btn = ctx.root.querySelector('#flc-again');
  btn?.addEventListener('click', () => {
    ctx.s = newFlashSession(s.scope, keys, 'play');
    saveFlashSession(ctx.s);
    ctx.show();
    ctx.root.querySelector('.flc-card')?.focus();
  });
  const back = ctx.root.querySelector('a.flc-btn');
  back.addEventListener('click', e => { e.preventDefault(); ctx.exit(); });
  (btn || back).focus();
}
