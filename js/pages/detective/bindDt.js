// The one set of listeners for #dt-app: buttons (data-act), case files (data-case), the four
// choices (data-pick; a tap is the answer), keys 1 to 4, Escape to leave full screen, and the
// share buttons.
import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { renderDt } from './renderDt.js';
import { openCase } from './openCase.js';
import { answerCase } from './answerCase.js';
import { nextCase } from './nextCase.js';
import { saveDt } from './saveDt.js';

function share(btn, act) {
  const box = btn.closest('.mm-share');
  trackEvent('share', { method: act === 'wa' ? 'whatsapp' : act === 'copy' ? 'copy' : 'share_sheet', placement: 'detective' });
  if (act === 'copy') navigator.clipboard?.writeText(box.dataset.text).then(() => { btn.textContent = t('mm.copied'); });
  if (act === 'more') navigator.share?.({ text: box.dataset.text }).catch(() => {});
}

function home(ctx) {
  ctx.view = 'home'; ctx.id = 0; ctx.confirm = false;
  renderDt(ctx, 'none');
  ctx.root.querySelector('[data-act="start"]')?.focus({ preventScroll: true });
}

// Start, or Next after a case: the next case not answered, else the score card.
function goNext(ctx) {
  const c = nextCase(ctx.store, ctx.cases);
  if (c) { openCase(ctx, c.id); return; }
  ctx.view = 'done'; ctx.confirm = false;
  renderDt(ctx);
}

export function bindDt(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    if (!ctx.cases && !e.target.closest('[data-act="retry"]')) return;
    const p = e.target.closest('[data-pick]');
    if (p && root.contains(p)) { answerCase(ctx, Number(p.dataset.pick)); return; }
    const f = e.target.closest('[data-case]');
    if (f && root.contains(f)) { openCase(ctx, Number(f.dataset.case)); return; }
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'copy' || act === 'more' || act === 'wa') share(b, act);
    else if (act === 'start' || act === 'next') goNext(ctx);
    else if (act === 'hint') { ctx.store.h[ctx.id] = 1; saveDt(ctx.store); renderDt(ctx, 'hint'); }
    else if (act === 'reset') { ctx.confirm = true; renderDt(ctx, 'none'); root.querySelector('[data-act="reset2"]')?.focus({ preventScroll: true }); }
    else if (act === 'reset2') { ctx.store.c = {}; ctx.store.h = {}; saveDt(ctx.store); goNext(ctx); }
    else if (act === 'retry') ctx.retry?.();
    else if (act === 'home') home(ctx);
  });
  root.ownerDocument.addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.classList.contains('dt-full') && !e.target.closest?.('.rq')) { home(ctx); return; }
    if (ctx.view !== 'case' || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('.rq')) return;
    const n = Number(e.key);
    const picks = root.querySelectorAll('[data-pick]:not([disabled])');
    if (picks.length && n >= 1 && n <= picks.length) { e.preventDefault(); picks[n - 1].click(); }
  });
}
