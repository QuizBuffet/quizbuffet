// Entry for the static /skills/flags/ page (scripts/build-flags.mjs). The build drew the home view
// with its buttons disabled; this fills in this browser's bests and makes it work. A reload during
// a round goes back into it, full screen. See "Flag quiz" in CLAUDE.md.
import { getFq } from './getFq.js';
import { renderFq } from './renderFq.js';
import { bindFq } from './bindFq.js';
import { takeRound } from './keepRound.js';

function initFlags() {
  const root = document.getElementById('fq-app');
  if (!root) return;
  const ctx = { root, store: getFq(), view: 'home', run: null, result: null, sel: { mode: 'name', region: 'all' } };
  bindFq(ctx);
  const kept = takeRound();
  if (kept && (kept.view === 'run' ? kept.run : kept.result)) Object.assign(ctx, kept);
  renderFq(ctx, ctx.view === 'home' ? 'none' : 'top');
}

initFlags();
