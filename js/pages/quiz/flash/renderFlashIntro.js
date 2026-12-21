// Before a round, the card table's start screen: an orange round chip, "Beat the deck.", a lead
// line with the real round size, stat pills (cards dealt, due today, learned, and the best round
// score when there is one), the round size chips (sizePickerHtml.js, qb_flash_size), Deal the
// cards (every due card first, then new ones, up to the chosen size) or "all caught up", the practice quiz link and the key and scoring hint; a fanned hand of
// five cards beside it (above it on a phone) whose front card is the round's first. A tap on the
// fan deals too.
import { getFlashDeck } from '../../../storage/getFlashDeck.js';
import { getFlashBest } from '../../../storage/getFlashBest.js';
import { getFlashSize } from '../../../storage/getFlashSize.js';
import { setFlashSize } from '../../../storage/setFlashSize.js';
import { sizePickerHtml } from './sizePickerHtml.js';
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { flashDay } from './flashDay.js';
import { flashCounts } from './flashCounts.js';
import { deckKeys } from './deckKeys.js';
import { caughtUpHtml } from './caughtUpHtml.js';
import { saveFlashSession } from './saveFlashSession.js';
import { flashPill } from './flashPill.js';
import { fanHtml } from './fanHtml.js';
import { ARROW } from './flashIcons.js';

export function renderFlashIntro(ctx) {
  const today = flashDay();
  const deck = getFlashDeck(ctx.cert);
  const all = deckKeys(ctx, deck, today, 'all');
  const size = getFlashSize();
  const keys = size === 'all' ? all : all.slice(0, size);
  const c = flashCounts(ctx.pool, deck, today);
  const best = getFlashBest(ctx.s.scope);
  const n = keys.length;
  ctx.setInfo('');
  ctx.setTop(null);
  const pills = `${flashPill(n, t('flash.dealt', { count: n }), 'yellow')}${flashPill(c.due, t('flash.due'), 'white')}${flashPill(c.learned, t('flash.learned'), 'white')}${best ? flashPill(best, t('flash.best'), 'white') : ''}`;
  const start = n
    ? `<button type="button" class="flc-cta" id="flc-start"><span>${t('flash.deal')}</span>${ARROW}</button>`
    : `<div class="flc-caught">${caughtUpHtml(c.next - today)}</div>`;
  ctx.root.innerHTML = `<div class="flc flc-page flc-intro">
    ${fanHtml(n ? ctx.byKey[keys[0]] : null, ctx.domainName)}
    <div class="flc-copy">
      <p class="flc-chip-o">${t('flash.round', { n: fmtNum(ctx.s.round || 1) })}</p>
      <h1 class="flc-h">${t('flash.heading')}</h1>
      ${n ? `<p class="flc-lead">${t('flash.lead', { count: n, n: fmtNum(n) })}</p>` : ''}
      <p class="flc-pills">${pills}</p>
    </div>
    <div class="flc-foot">
      ${n ? sizePickerHtml(size, all.length) : ''}
      <div class="flc-go">${start}<a class="flc-alt" href="${modeLaunchUrl('practice', ctx.certSlug, ctx.domainSlug)}">${t('flash.practice')} ${ARROW}</a></div>
      <p class="flc-hint flc-hint-wide">${t('flash.keysWide')} · ${t('flash.scoring')}</p>
      <p class="flc-hint flc-hint-touch">${t('flash.scoring')}</p>
    </div>
  </div>`;
  ctx.root.querySelector('.flc-size')?.addEventListener('click', e => {
    const chip = e.target.closest('[data-size]');
    if (!chip || chip.getAttribute('aria-pressed') === 'true') return;
    const v = chip.dataset.size;
    setFlashSize(v === 'all' ? 'all' : Number(v));
    ctx.show();
    ctx.root.querySelector(`[data-size="${v}"]`)?.focus();
  });
  const btn = ctx.root.querySelector('#flc-start');
  if (!btn) return;
  const deal = () => {
    Object.assign(ctx.s, { status: 'play', keys, i: 0, flipped: false, score: 0, combo: 0 });
    saveFlashSession(ctx.s);
    ctx.show();
    ctx.root.querySelector('.flc-card')?.focus();
  };
  btn.addEventListener('click', deal);
  ctx.root.querySelector('.flc-fan').addEventListener('click', deal);
  btn.focus({ focusVisible: false });
}
