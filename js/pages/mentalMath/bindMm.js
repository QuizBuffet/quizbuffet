// The one set of listeners for #mm-app: buttons (data-act), the answer form, the challenge's
// check-as-you-type (a right number moves on at once), and the share buttons.
import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { renderMm } from './renderMm.js';
import { startChallenge } from './startChallenge.js';
import { startLesson, startDaily } from './startSet.js';
import { readAnswer } from './readAnswer.js';
import { answerChallenge } from './answerChallenge.js';
import { answerSet } from './answerSet.js';
import { nextInSet } from './nextInSet.js';
import { loadRay } from './loadRay.js';

function needLessons(ctx, then) {
  if (ctx.lessons) { then(); return; }
  loadRay().then(l => { ctx.lessons = l; then(); }, () => { ctx.view = 'err'; ctx.retry = then; renderMm(ctx); });
}

function share(btn, act) {
  const box = btn.closest('.mm-share');
  const text = box.dataset.text;
  trackEvent('share', { method: act === 'wa' ? 'whatsapp' : act === 'copy' ? 'copy' : 'share_sheet', placement: `mental_math_${box.dataset.kind}` });
  if (act === 'copy') navigator.clipboard?.writeText(text).then(() => { btn.textContent = t('mm.copied'); });
  if (act === 'more') navigator.share?.({ text }).catch(() => {});
}

// A number pad key: a digit or delete changes the answer box (and fires input, so the challenge
// checks as you go); Check submits.
function pressKey(root, key) {
  const box = root.querySelector('#mm-in');
  if (!box || box.disabled) return;
  if (key === 'ok') { box.form.requestSubmit(); return; }
  box.value = key === 'del' ? box.value.slice(0, -1) : (box.value + key).slice(0, 7);
  box.dispatchEvent(new Event('input', { bubbles: true }));
}

export function bindMm(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const k = e.target.closest('[data-key]');
    if (k && root.contains(k)) { pressKey(root, k.dataset.key); return; }
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'copy' || act === 'more' || act === 'wa') { share(b, act); return; }
    if (act !== 'skip') clearInterval(ctx.tick);
    if (act === 'go') startChallenge(ctx);
    else if (act === 'learn') needLessons(ctx, () => { ctx.view = 'learn'; renderMm(ctx); });
    else if (act === 'lesson') needLessons(ctx, () => startLesson(ctx, Number(b.dataset.lesson)));
    else if (act === 'daily') startDaily(ctx);
    else if (act === 'next') nextInSet(ctx);
    else if (act === 'skip') answerChallenge(ctx, null, true);
    else if (act === 'retry') ctx.retry?.();
    else if (act === 'home') { ctx.run = null; ctx.view = 'home'; renderMm(ctx); }
  });
  root.addEventListener('submit', e => {
    if (e.target.dataset.form !== 'answer') return;
    e.preventDefault();
    const box = root.querySelector('#mm-in');
    const v = readAnswer(box.value);
    if (v === null) { box.setAttribute('aria-invalid', 'true'); box.placeholder = t('mm.badInput'); box.value = ''; return; }
    if (ctx.run.kind === 'challenge') answerChallenge(ctx, v); else answerSet(ctx, v);
  });
  root.addEventListener('input', e => {
    if (e.target.id !== 'mm-in' || ctx.run?.kind !== 'challenge') return;
    if (readAnswer(e.target.value) === ctx.run.cur.a) answerChallenge(ctx, ctx.run.cur.a);
  });
  root.addEventListener('keydown', e => {
    if (e.key === 'Enter' && ctx.view === 'run' && ctx.run?.last && ctx.run.kind !== 'challenge' && e.target.id !== 'mm-next' && !e.target.closest('.rq')) { e.preventDefault(); nextInSet(ctx); }
  });
}
