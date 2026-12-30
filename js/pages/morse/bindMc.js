// The one set of listeners for #mc-app: buttons (data-act), Read it picks (data-pick), Learn's
// hear buttons (data-hear), the cipher form, the Tap it key (bindKey), and keys: 1 to 4 pick,
// Enter checks or goes Next, space is the key, . and - send a dot or dash, Backspace takes one
// back, Escape leaves a round.
import { renderMc } from './renderMc.js';
import { startRound } from './startRound.js';
import { answerMc } from './answerMc.js';
import { nextMc } from './nextMc.js';
import { levelOf } from './levelOf.js';
import { playQ } from './playQ.js';
import { playCode } from './playCode.js';
import { charCode } from './charCode.js';
import { tapSent } from './tapSent.js';
import { bindKey } from './bindKey.js';
import { keyTone } from './keyTone.js';

function home(ctx) { keyTone(false); ctx.run = null; ctx.view = 'home'; renderMc(ctx); }

function act(ctx, b) {
  const a = b.dataset.act;
  const lv = levelOf(ctx.store);
  if (a === 'start') startRound(ctx, 'read', lv, null, 'read');
  else if (a === 'tap') startRound(ctx, 'tap', lv, null);
  else if (a === 'practice') startRound(ctx, 'read', Number(b.dataset.g), null, 'learn');
  else if (a === 'cipher') startRound(ctx, 'cipher', 0, b.dataset.type);
  else if (a === 'again') { const [m, g, ty, src] = ctx.result.again; startRound(ctx, m, m === 'read' && src === 'read' ? lv : g, ty, src); }
  else if (a === 'learn' || a === 'ciphers') { ctx.view = a; renderMc(ctx); }
  else if (a === 'home') home(ctx);
  else if (a === 'play') playQ(ctx);
  else if (a === 'next') nextMc(ctx);
  else if (a === 'clear') tapSent(ctx, 'clear');
  else if (a === 'send' && ctx.run.sent) answerMc(ctx, ctx.run.sent);
}

export function bindMc(ctx) {
  const root = ctx.root;
  const key = bindKey(ctx);
  root.addEventListener('click', e => {
    const h = e.target.closest('[data-hear]');
    if (h && root.contains(h)) { playCode([charCode(h.dataset.hear)]); return; }
    const p = e.target.closest('[data-pick]');
    if (p && root.contains(p)) { answerMc(ctx, p.dataset.pick); return; }
    const b = e.target.closest('[data-act]');
    if (b && root.contains(b)) act(ctx, b);
  });
  root.addEventListener('submit', e => {
    if (e.target.dataset.form !== 'cipher') return;
    e.preventDefault();
    const box = root.querySelector('#mc-in');
    const v = box.value.toLowerCase().replace(/[^a-z]/g, '');
    if (!v) { box.focus(); return; }
    answerMc(ctx, v);
  });
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape' && root.classList.contains('mc-full') && !e.target.closest?.('.rq')) { e.preventDefault(); home(ctx); return; }
    if (ctx.view !== 'run' || e.target.closest?.('.rq, summary') || e.target.id === 'mc-in') return;
    const run = ctx.run, q = run.qs[run.i];
    if (run.answered) { if (e.key === 'Enter' && !e.target.closest?.('button, a')) { e.preventDefault(); nextMc(ctx); } return; }
    if (q.kind === 'read') {
      const n = Number(e.key);
      if (n >= 1 && n <= 4) { e.preventDefault(); answerMc(ctx, q.choices[n - 1]); }
    } else if (q.kind === 'tap') {
      if (e.key === ' ') { if (e.target.closest?.('button:not(#mc-key), a')) return; e.preventDefault(); if (!e.repeat) key.down(); }
      else if (e.key === '.' || e.key === '-') { e.preventDefault(); tapSent(ctx, e.key); }
      else if (e.key === 'Backspace') { e.preventDefault(); tapSent(ctx, 'del'); }
      else if (e.key === 'Enter' && run.sent && !e.target.closest?.('button:not(#mc-key), a')) { e.preventDefault(); answerMc(ctx, run.sent); }
    }
  });
  document.addEventListener('keyup', e => { if (e.key === ' ' && ctx.view === 'run') { e.preventDefault(); key.up(); } });
  // the tone never keeps sounding if the tab is left mid-press
  document.addEventListener('visibilitychange', () => { if (document.hidden) key.up(); });
}
