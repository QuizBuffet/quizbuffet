// Entry for the static /skills/drawing/ page (scripts/build-drawing.mjs). The build drew the home
// view for a new visitor (buttons disabled); this fills it from qb_draw and makes it work.
// See "Drawing and cursive" in CLAUDE.md.
import { getDr } from './getDr.js';
import { renderDr } from './renderDr.js';
import { bindDr } from './bindDr.js';

function initDrawing() {
  const root = document.getElementById('dr-app');
  if (!root) return;
  const ctx = { root, store: getDr(), view: 'home', cur: null, ink: [], result: null, geo: null };
  ctx.onInk = () => {
    if (!ctx.empty) return;
    ctx.empty = false;
    const how = root.querySelector('.dr-how');
    if (how) how.remove();
  };
  bindDr(ctx);
  renderDr(ctx, 'none');
}

initDrawing();
