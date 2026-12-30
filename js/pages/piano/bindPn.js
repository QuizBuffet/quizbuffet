// The one set of listeners for #pn-app: buttons (data-act), piano keys (data-pc), and on a computer
// the letter keys C D E F G A B (with Shift, the sharp of C D F G A), Enter or Space for Next,
// Escape to leave full screen.
import { toggleSound } from '../../utils/soundPref.js';
import { renderPn } from './renderPn.js';
import { startStep } from './startStep.js';
import { answerPn } from './answerPn.js';
import { nextPn } from './nextPn.js';

const LETTER = { KeyC: 0, KeyD: 2, KeyE: 4, KeyF: 5, KeyG: 7, KeyA: 9, KeyB: 11 };

function home(ctx) {
  ctx.run = null;
  ctx.view = 'home';
  renderPn(ctx);
}

export function bindPn(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const k = e.target.closest('[data-pc]');
    if (k && root.contains(k)) { answerPn(ctx, Number(k.dataset.pc)); return; }
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'start') startStep(ctx);
    else if (act === 'step') startStep(ctx, Number(b.dataset.step));
    else if (act === 'next') nextPn(ctx);
    else if (act === 'home') home(ctx);
    else if (act === 'sound') { const on = toggleSound(); b.setAttribute('aria-pressed', String(on)); renderPn(ctx); }
  });
  root.ownerDocument.addEventListener('keydown', e => {
    if (ctx.view === 'home' || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('.rq')) return;
    if (e.key === 'Escape') { home(ctx); return; }
    if (ctx.view !== 'run') return;
    if (ctx.run.last) {
      // Enter or Space is Next (also on the focused Next button: handled here, so it fires once);
      // on another focused button (the X, Report) the key keeps its own meaning
      if ((e.key === 'Enter' || e.key === ' ') && (e.target.id === 'pn-next' || !e.target.closest?.('button'))) { e.preventDefault(); nextPn(ctx); }
      return;
    }
    if (!(e.code in LETTER)) return;
    const pc = LETTER[e.code];
    if (e.shiftKey && (pc === 4 || pc === 11)) return;
    e.preventDefault();
    answerPn(ctx, (pc + (e.shiftKey ? 1 : 0)) % 12);
  });
}
