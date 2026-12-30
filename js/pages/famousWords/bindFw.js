// The one set of listeners for #fw-app: buttons (data-act: start with its data-mode, next, home,
// the share buttons), answer picks (data-pick), keys 1 to 4 for picks and Enter for Next, and
// Escape to leave a full-screen round.
import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { renderFw } from './renderFw.js';
import { startRound } from './startRound.js';
import { answerFw } from './answerFw.js';
import { nextFw } from './nextFw.js';

function share(btn, act) {
  const box = btn.closest('.mm-share');
  trackEvent('share', { method: act === 'wa' ? 'whatsapp' : act === 'copy' ? 'copy' : 'share_sheet', placement: 'famous_words' });
  if (act === 'copy') navigator.clipboard?.writeText(box.dataset.text).then(() => { btn.textContent = t('mm.copied'); });
  if (act === 'more') navigator.share?.({ text: box.dataset.text }).catch(() => {});
}

function home(ctx) { ctx.run = null; ctx.result = null; ctx.view = 'home'; renderFw(ctx); }

export function bindFw(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]');
    if (p && root.contains(p)) { answerFw(ctx, Number(p.dataset.pick)); return; }
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'copy' || act === 'more' || act === 'wa') share(b, act);
    else if (act === 'start') startRound(ctx, b.dataset.mode);
    else if (act === 'next') nextFw(ctx);
    else if (act === 'home') home(ctx);
  });
  root.ownerDocument.addEventListener('keydown', e => {
    if (!root.classList.contains('fw-full') || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('.rq')) return;
    if (e.key === 'Escape') { home(ctx); return; }
    if (ctx.view !== 'run') return;
    const answered = ctx.run.got[ctx.run.i] !== undefined;
    if (e.key === 'Enter' && answered && e.target.id !== 'fw-next' && !e.target.closest?.('a, button')) { e.preventDefault(); nextFw(ctx); return; }
    const picks = root.querySelectorAll('.fw-pick:not([disabled])');
    const n = Number(e.key);
    if (!answered && n >= 1 && n <= picks.length) { e.preventDefault(); picks[n - 1].click(); }
  });
}
