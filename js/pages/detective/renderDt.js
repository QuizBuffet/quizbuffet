// Draws the current view into #dt-app (home, a case, the score card, a load error) and puts focus
// where the player needs it. A case and the score card play full screen with a round X.
import { t } from '../../i18n/t.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { caseHtml } from './caseHtml.js';
import { doneHtml } from './doneHtml.js';
import { keepCase } from './keepCase.js';

function errHtml() {
  return `<div class="mm-err"><p>${esc(t('dt.loadErr'))}</p><button type="button" class="mm-btn mm-btn-gold" data-act="retry">${esc(t('dt.retry'))}</button></div>`;
}

export function renderDt(ctx, focus = 'top') {
  const v = ctx.view, cases = ctx.cases;
  const c = v === 'case' ? cases.find(x => x.id === ctx.id) : null;
  const got = c && ctx.store.c[c.id] ? ctx.store.c[c.id][0] : null;
  const hint = c ? !!(ctx.store.h[c.id] || (ctx.store.c[c.id] && ctx.store.c[c.id][1])) : false;
  const html = c ? caseHtml(c, got, hint, cases.length, !cases.some(x => !ctx.store.c[x.id] && x.id !== c.id))
    : v === 'done' ? doneHtml(ctx.store, cases, fmtDate(new Date()), ctx.confirm)
      : v === 'err' ? errHtml()
        : homeHtml(ctx.store, cases, true);
  const full = !!c || v === 'done';
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x" data-act="home" aria-label="${esc(t('dt.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  keepCase(ctx);
  ctx.root.classList.toggle('dt-full', full);
  document.documentElement.classList.toggle('mm-lock', full);
  if (navigator.share) for (const b of ctx.root.querySelectorAll('.mm-more')) b.hidden = false;
  if (!full) return;
  if (focus === 'after') {
    const after = ctx.root.querySelector('#dt-after');
    after?.scrollIntoView({ block: 'start' });
    ctx.root.querySelector('#dt-next')?.focus({ preventScroll: true });
  } else if (focus === 'hint') {
    ctx.root.querySelector('.dt-hint')?.scrollIntoView({ block: 'nearest' });
  } else {
    ctx.root.scrollTop = 0;
    (ctx.root.querySelector('.dt-title') || ctx.root.querySelector('.mm-card-wrap .mm-btn'))?.focus({ preventScroll: true });
  }
}
