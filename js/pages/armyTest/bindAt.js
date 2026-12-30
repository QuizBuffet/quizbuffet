// The one set of listeners for #at-app: buttons (data-act), answer picks (data-pick), the number
// pad (data-key), the number form, keys 1 to 4 for picks, and the share buttons.
import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { readAnswer } from '../mentalMath/readAnswer.js';
import { renderAt } from './renderAt.js';
import { startAt } from './startAt.js';
import { goPart } from './goPart.js';
import { answerAt } from './answerAt.js';

const pickValue = v => (v === 't' ? true : v === 'f' ? false : v === 's' || v === 'o' ? v : Number(v));

function share(btn, act) {
  const box = btn.closest('.mm-share');
  trackEvent('share', { method: act === 'wa' ? 'whatsapp' : act === 'copy' ? 'copy' : 'share_sheet', placement: 'army_test' });
  if (act === 'copy') navigator.clipboard?.writeText(box.dataset.text).then(() => { btn.textContent = t('at.copied'); });
  if (act === 'more') navigator.share?.({ text: box.dataset.text }).catch(() => {});
}

export function bindAt(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const k = e.target.closest('[data-key]');
    if (k && root.contains(k)) {
      const box = root.querySelector('#mm-in');
      if (!box) return;
      if (k.dataset.key === 'ok') { box.form.requestSubmit(); return; }
      box.value = k.dataset.key === 'del' ? box.value.slice(0, -1) : (box.value + k.dataset.key).slice(0, 7);
      return;
    }
    const p = e.target.closest('[data-pick]');
    if (p && root.contains(p)) { answerAt(ctx, pickValue(p.dataset.pick)); return; }
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'copy' || act === 'more' || act === 'wa') share(b, act);
    else if (act === 'start') startAt(ctx);
    else if (act === 'go') goPart(ctx);
    else if (act === 'skip') answerAt(ctx, null);
    else if (act === 'home') { clearInterval(ctx.tick); ctx.run = null; ctx.view = 'home'; renderAt(ctx); }
  });
  root.addEventListener('submit', e => {
    if (e.target.dataset.form !== 'answer') return;
    e.preventDefault();
    const box = root.querySelector('#mm-in');
    const v = readAnswer(box.value);
    if (v === null) { box.setAttribute('aria-invalid', 'true'); box.placeholder = t('at.badInput'); box.value = ''; return; }
    answerAt(ctx, v);
  });
  root.addEventListener('keydown', e => {
    if (ctx.view !== 'run' || e.target.id === 'mm-in' || e.ctrlKey || e.metaKey || e.altKey) return;
    const picks = root.querySelectorAll('[data-pick]');
    const n = Number(e.key);
    if (picks.length && n >= 1 && n <= picks.length) { e.preventDefault(); picks[n - 1].click(); }
  });
}
