// Clicks, the typing form and keys for the drill area: tabs (arrows move between them), the
// Typing / Choices switch, choices, Check and Next. Keys: Enter checks (in the box) and moves to
// the next question once answered; 1 to 4 pick a choice (not while typing in the box).
import { renderSnt } from './renderSnt.js';
import { nextSnt } from './nextSnt.js';
import { gradeSnt } from './gradeSnt.js';
import { SNT_DRILLS } from './sntDrills.js';

export function bindSnt(ctx, root) {
  const toTab = (id, focus) => { ctx.drill = id; ctx.q = ctx.qs[id]; Object.assign(ctx, ctx.st[id]); renderSnt(ctx, root, focus); };
  const save = () => { ctx.qs[ctx.drill] = ctx.q; ctx.st[ctx.drill] = { done: ctx.done, right: ctx.right, picked: ctx.picked, typed: ctx.typed, err: ctx.err }; };
  root.addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]');
    if (tab) { save(); toTab(tab.dataset.tab, 'tab'); return; }
    const mode = e.target.closest('[data-mode]');
    if (mode) {
      const typed = root.querySelector('#snt-in');
      if (typed && !ctx.done) ctx.typed = typed.value;
      ctx.mode[ctx.drill] = mode.dataset.mode;
      ctx.err = false;
      renderSnt(ctx, root, 'mode');
      return;
    }
    const choice = e.target.closest('[data-choice]');
    if (choice && !ctx.done) { gradeSnt(ctx, root, Number(choice.dataset.choice)); return; }
    if (e.target.closest('[data-next]')) nextSnt(ctx, root, 'input');
  });
  root.addEventListener('submit', e => {
    e.preventDefault();
    const input = root.querySelector('#snt-in');
    if (input && !ctx.done) gradeSnt(ctx, root, input.value);
  });
  root.addEventListener('keydown', e => {
    const tab = e.target.closest('[role="tab"]');
    if (tab && (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End')) {
      e.preventDefault();
      const ids = SNT_DRILLS.map(d => d.id);
      const i = ids.indexOf(ctx.drill);
      const j = { ArrowRight: (i + 1) % ids.length, ArrowLeft: (i + ids.length - 1) % ids.length, Home: 0, End: ids.length - 1 }[e.key];
      save();
      toTab(ids[j], 'tab');
    }
  });
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || !root.contains(document.activeElement) && document.activeElement !== document.body) return;
    const inBox = e.target.id === 'snt-in';
    if (e.key === 'Enter' && ctx.done && !e.target.closest('button, a, summary')) { e.preventDefault(); nextSnt(ctx, root, 'input'); return; }
    if (!inBox && !ctx.done && /^[1-4]$/.test(e.key) && root.querySelector('.snt-choice')) { e.preventDefault(); gradeSnt(ctx, root, Number(e.key) - 1); }
  });
}
