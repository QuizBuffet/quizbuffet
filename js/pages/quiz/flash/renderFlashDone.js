// Round done on the card table: the round chip, "Round done", the round score in points (with
// "New best score" or the best round so far), how many cards were known of those gone through
// (and a bar), the deck counts now, Next round (straight into the next due and new cards, when
// there are any) and Back to the test.
import { getFlashDeck } from '../../../storage/getFlashDeck.js';
import { getFlashSize } from '../../../storage/getFlashSize.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { flashDay } from './flashDay.js';
import { flashCounts } from './flashCounts.js';
import { flashCountsHtml } from './flashCountsHtml.js';
import { deckKeys } from './deckKeys.js';
import { caughtUpHtml } from './caughtUpHtml.js';
import { newFlashSession } from './newFlashSession.js';
import { saveFlashSession } from './saveFlashSession.js';
import { ARROW, STAR } from './flashIcons.js';

export function renderFlashDone(ctx) {
  const { s } = ctx;
  const today = flashDay();
  const deck = getFlashDeck(ctx.cert);
  const keys = deckKeys(ctx, deck, today, getFlashSize());
  const c = flashCounts(ctx.pool, deck, today);
  const score = s.score || 0;
  ctx.setInfo('');
  ctx.setTop(null);
  const more = keys.length
    ? `<button type="button" class="flc-cta" id="flc-again"><span>${t('flash.again', { count: keys.length, n: fmtNum(keys.length) })}</span>${ARROW}</button>`
    : `<div class="flc-caught">${caughtUpHtml(c.next - today)}</div>`;
  const best = s.newBest
    ? `<p class="flc-best flc-best-new"><span class="flc-num flc-num-yellow">${STAR}</span>${t('flash.newBest')}</p>`
    : (s.best ? `<p class="flc-best">${t('flash.bestWas', { count: s.best, n: fmtNum(s.best) })}</p>` : '');
  const pct = s.reviewed ? Math.round((s.knew / s.reviewed) * 100) : 0;
  ctx.root.innerHTML = `<div class="flc flc-page flc-done">
    <div class="flc-copy">
      <p class="flc-chip-o">${t('flash.round', { n: fmtNum(s.round || 1) })}</p>
      <h1 class="flc-h">${t('flash.done')}</h1>
      <p class="flc-total">${t('flash.points', { count: score, n: fmtNum(score) })}</p>
      ${best}
      <p class="flc-lead">${t('flash.doneLine', { count: s.reviewed, n: fmtNum(s.reviewed), knew: fmtNum(s.knew) })}</p>
      <div class="flc-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
      ${flashCountsHtml(c)}
    </div>
    <div class="flc-foot">
      <div class="flc-go">${more}<a class="flc-alt" href="${ctx.backLink}">${t('flash.back')} ${ARROW}</a></div>
    </div>
  </div>`;
  const btn = ctx.root.querySelector('#flc-again');
  btn?.addEventListener('click', () => {
    ctx.s = { ...newFlashSession(s.scope, keys, 'play', (s.round || 1) + 1), starred: !!ctx.starred };
    saveFlashSession(ctx.s);
    ctx.show();
    ctx.root.querySelector('.flc-card')?.focus();
  });
  const back = ctx.root.querySelector('a.flc-alt');
  back.addEventListener('click', e => { e.preventDefault(); ctx.exit(); });
  (btn || back).focus({ focusVisible: false });
}
