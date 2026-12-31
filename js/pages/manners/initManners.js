// Entry for the static /skills/manners/ page (scripts/build-manners.mjs). The build drew the start
// view with Start disabled; this makes it work and resumes the screen kept through a reload.
import { getMn } from './getMn.js';
import { renderMn } from './renderMn.js';
import { bindMn } from './bindMn.js';
import { readRound } from './keepRound.js';
import { resumeMn } from './resumeMn.js';
import { loadScenarios } from './loadScenarios.js';

function initManners() {
  const root = document.getElementById('mn-app');
  if (!root) return;
  const ctx = { root, total: Number(root.dataset.total), store: getMn(), view: 'home', run: null, result: null, nextAt: 0 };
  bindMn(ctx);
  const kept = readRound();
  if (!kept) { renderMn(ctx); return; }
  loadScenarios().then(list => {
    const ok = resumeMn(ctx, kept, list);
    renderMn(ctx, ok && ctx.view === 'run' && ctx.run.got[ctx.run.i] != null ? 'next' : 'top');
  }, () => renderMn(ctx));
}

initManners();
