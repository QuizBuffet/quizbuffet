// The one set of listeners for #mm-app: buttons (data-act), the answer form (an answer counts
// only on Check or Enter, owner 2026-12-30: "I should be seeing what I entered"), and the share buttons.
import { mmSound } from './mmSound.js';
import { soundBtnHtml } from './soundBtnHtml.js';
import { toggleSound } from '../../utils/soundPref.js';
import { redrawLevels } from './redrawLevels.js';
import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { renderMm } from './renderMm.js';
import { keepPlay } from './keepPlay.js';
import { startChallenge } from './startChallenge.js';
import { startLesson, startDaily } from './startSet.js';
import { readAnswer } from './readAnswer.js';
import { endChallenge } from './endChallenge.js';
import { answerChallenge, nextChallenge } from './answerChallenge.js';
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

// A number pad key: a digit or delete changes the answer box; Check submits.
function pressKey(root, key) {
  const box = root.querySelector('#mm-in');
  if (!box || box.disabled) return;
  if (key === 'ok') { box.form.requestSubmit(); return; }
  mmSound(key === 'del' ? 'delete' : 'tap');
  if (key === 'neg') box.value = box.value.startsWith('-') ? box.value.slice(1) : `-${box.value}`;
  else box.value = key === 'del' ? box.value.slice(0, -1) : (box.value + key).slice(0, 8);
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
    if (act === 'sound') {
      // the sound switch: flips the site sound setting and redraws only itself (the clock keeps running)
      const on = toggleSound();
      b.outerHTML = soundBtnHtml();
      root.querySelector('.mg-snd')?.focus({ preventScroll: true });
      if (on) mmSound('tap');
      return;
    }
    if (act !== 'skip' && act !== 'cnext' && act !== 'lvgrp') clearInterval(ctx.tick);
    if (act === 'go') startChallenge(ctx);
    else if (act === 'play') startChallenge(ctx, true, 0, b.dataset.bonus || '');
    else if (act === 'lv') { startChallenge(ctx, true, Number(b.dataset.lv) || 1); keepPlay(ctx); }
    else if (act === 'lvgrp') {
      // a range of older levels: open its levels under the row, or close it when it is open
      const a = Number(b.dataset.from), z = Number(b.dataset.to);
      const same = ctx.lvOpen && ctx.lvOpen.a === a && ctx.lvOpen.b === z;
      ctx.lvOpen = same || b.getAttribute('aria-expanded') === 'true' ? null : { a, b: z };
      redrawLevels(ctx, a, z);
    }
    else if (act === 'done') endChallenge(ctx);
    else if (act === 'learn') needLessons(ctx, () => { ctx.view = 'learn'; renderMm(ctx); });
    else if (act === 'lesson') needLessons(ctx, () => startLesson(ctx, Number(b.dataset.lesson)));
    else if (act === 'daily') startDaily(ctx);
    else if (act === 'next') nextInSet(ctx);
    else if (act === 'skip') answerChallenge(ctx, null, true);
    else if (act === 'cnext') nextChallenge(ctx);
    else if (act === 'retry') ctx.retry?.();
    else if (act === 'home') { ctx.run = null; ctx.view = 'home'; renderMm(ctx); }
  });
  // Check stays off until something is typed (owner 2026-12-30); typing and the pad both fire input
  root.addEventListener('input', e => {
    if (e.target.id !== 'mm-in') return;
    const empty = !e.target.value.trim();
    for (const b of root.querySelectorAll('[data-key="ok"], [data-check]')) b.disabled = empty;
  });
  root.addEventListener('submit', e => {
    if (e.target.dataset.form !== 'answer') return;
    e.preventDefault();
    const box = root.querySelector('#mm-in');
    if (!box.value.trim()) return; // Enter on an empty box does nothing
    const v = readAnswer(box.value);
    if (v === null) { box.setAttribute('aria-invalid', 'true'); box.placeholder = t('mm.badInput'); box.value = ''; box.dispatchEvent(new Event('input', { bubbles: true })); return; }
    if (ctx.run.kind === 'challenge') answerChallenge(ctx, v); else answerSet(ctx, v);
  });
  root.ownerDocument.addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.classList.contains('mm-full') && !e.target.closest?.('.rq')) { clearInterval(ctx.tick); ctx.run = null; ctx.view = 'home'; renderMm(ctx); }
  });
  root.addEventListener('keydown', e => {
    if (e.key === 'Enter' && ctx.view === 'run' && ctx.run?.last && ctx.run.kind !== 'challenge' && e.target.id !== 'mm-next' && !e.target.closest('.rq')) { e.preventDefault(); nextInSet(ctx); }
  });
  // in a challenge round Enter after an answer is Next, wherever focus is (the gold key is focused
  // after an answer, so this catches a click elsewhere that moved focus away)
  root.ownerDocument.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || ctx.view !== 'run' || ctx.run?.kind !== 'challenge' || !ctx.run.last) return;
    if (e.target.closest?.('button, a, .rq')) return;
    e.preventDefault(); nextChallenge(ctx);
  });
}
