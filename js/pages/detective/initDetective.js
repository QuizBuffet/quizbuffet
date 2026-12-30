// Entry for the static /skills/detective/ page (scripts/build-detective.mjs). The build drew the
// home view for a new visitor (buttons disabled); this loads the cases, fills the view from
// qb_detective and makes it work. A reload in the middle of a case comes back to it full screen.
import { getDt } from './getDt.js';
import { renderDt } from './renderDt.js';
import { bindDt } from './bindDt.js';
import { loadCases } from './loadCases.js';
import { takeCase } from './keepCase.js';

function initDetective() {
  const root = document.getElementById('dt-app');
  if (!root) return;
  const ctx = { root, store: getDt(), view: 'home', id: 0, cases: null, confirm: false };
  bindDt(ctx);
  const kept = takeCase();
  const go = () => loadCases().then(cases => {
    ctx.cases = cases;
    if (kept && kept.view === 'done') ctx.view = 'done';
    else if (kept && kept.view === 'case' && cases.some(c => c.id === kept.id)) { ctx.view = 'case'; ctx.id = kept.id; }
    else ctx.view = 'home';
    renderDt(ctx, 'none');
  }, () => { ctx.view = 'err'; renderDt(ctx); });
  ctx.retry = go;
  go();
}

initDetective();
