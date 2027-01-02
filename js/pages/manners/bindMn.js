// The one set of listeners for #mn-app: buttons (data-act), answers (data-ans), keys 1 to 3 (or R,
// F, D) to answer, Enter for Next, Escape to leave full screen, and the share buttons.
import { t } from '../../i18n/t.js';
import { MN } from '../../data/manners.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { toggleSound } from '../../utils/soundPref.js';
import { mmSound } from '../mentalMath/mmSound.js';
import { soundBtnHtml } from '../mentalMath/soundBtnHtml.js';
import { startMn } from './startMn.js';
import { answerMn } from './answerMn.js';
import { nextMn } from './nextMn.js';
import { endMn } from './endMn.js';
import { overMn } from './overMn.js';
import { leaveMn } from './leaveMn.js';

const LETTER = { r: 'r', f: 'f', d: 'd' };

function share(btn, act) {
  const box = btn.closest('.mm-share');
  trackEvent('share', { method: act === 'wa' ? 'whatsapp' : act === 'copy' ? 'copy' : 'share_sheet', placement: 'manners' });
  if (act === 'copy') navigator.clipboard?.writeText(box.dataset.text).then(() => { btn.textContent = t('mn.copied'); });
  if (act === 'more') navigator.share?.({ text: box.dataset.text }).catch(() => {});
}

export function bindMn(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const a = e.target.closest('[data-ans]');
    if (a && root.contains(a)) { answerMn(ctx, a.dataset.ans); return; }
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'copy' || act === 'more' || act === 'wa') share(b, act);
    else if (act === 'sound') {
      if (toggleSound()) mmSound('tap');
      b.outerHTML = soundBtnHtml();
      root.querySelector('.mg-snd')?.focus({ preventScroll: true });
    } else if (act === 'start') { mmSound('start'); startMn(ctx); }
    else if (act === 'next') nextMn(ctx);
    else if (act === 'over') overMn(ctx, b);
    // the button stands where Next was: the second tap of a double tap must not end the sitting
    else if (act === 'done') { if (Date.now() - ctx.nextAt > 700) endMn(ctx); }
    else if (act === 'home') leaveMn(ctx);
  });
  root.ownerDocument.addEventListener('keydown', e => {
    if (!root.classList.contains('mn-full') || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('.rq')) return;
    if (e.key === 'Escape') { e.preventDefault(); leaveMn(ctx); return; }
    if (ctx.view !== 'run') return;
    const done = ctx.run.got[ctx.run.i] != null;
    const k = e.key.toLowerCase();
    const n = Number(e.key);
    if (!done && (LETTER[k] || (n >= 1 && n <= 3))) { e.preventDefault(); answerMn(ctx, LETTER[k] || MN.ANSWERS[n - 1]); return; }
    if (done && e.key === 'Enter' && e.target.id !== 'mn-next') { e.preventDefault(); nextMn(ctx); }
  });
}
