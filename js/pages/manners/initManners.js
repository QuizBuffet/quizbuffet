// Entry for the static /skills/manners/ page (scripts/build-manners.mjs). The build drew the start
// view with Start disabled; this makes it work and resumes a round kept through a reload.
import { getMn } from './getMn.js';
import { renderMn } from './renderMn.js';
import { bindMn } from './bindMn.js';
import { readRound } from './keepRound.js';
import { loadScenarios } from './loadScenarios.js';

function initManners() {
  const root = document.getElementById('mn-app');
  if (!root) return;
  const ctx = { root, store: getMn(), view: 'home', run: null, result: null };
  bindMn(ctx);
  const kept = readRound();
  if (!kept) { renderMn(ctx); return; }
  loadScenarios().then(list => {
    const byId = new Map(list.map(s => [s.id, s]));
    const ids = kept.v === 'run' ? kept.ids : kept.r.items;
    if (!ids.every(id => byId.has(id))) { renderMn(ctx); return; }
    if (kept.v === 'run') { ctx.run = { items: ids.map(id => byId.get(id)), i: kept.i, got: kept.got }; ctx.view = 'run'; }
    else { ctx.result = { ...kept.r, items: ids.map(id => byId.get(id)) }; ctx.view = 'done'; }
    renderMn(ctx, ctx.view === 'run' && kept.got[kept.i] != null ? 'next' : 'top');
  }, () => renderMn(ctx));
}

initManners();
