// Entry for the static /skills/shorthand/ page (scripts/build-shorthand.mjs). The build drew the
// home view for a new visitor (buttons disabled); this fills it from qb_sh, makes it work, and
// after a reload brings back the screen that was on show. See "Shorthand" in CLAUDE.md.
import { getSh } from './getSh.js';
import { renderSh } from './renderSh.js';
import { bindSh } from './bindSh.js';
import { takeRound } from './keepRound.js';

function initShorthand() {
  const root = document.getElementById('sh-app');
  if (!root) return;
  const ctx = { root, store: getSh(), view: 'home', unit: null, run: null, result: null, pad: { pts: [], u: 1 } };
  bindSh(ctx);
  const kept = takeRound();
  if (kept && (kept.view === 'learn' ? kept.unit : kept.view === 'run' ? kept.run : kept.result)) {
    ctx.view = kept.view; ctx.unit = kept.unit; ctx.run = kept.run; ctx.result = kept.result;
  }
  renderSh(ctx, ctx.view === 'home' ? 'none' : 'top');
}

initShorthand();
