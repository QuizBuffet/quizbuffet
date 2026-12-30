// Entry for the static /skills/morse/ page (scripts/build-morse.mjs). The build drew the home
// view with its buttons disabled; this fills in the level and bests and makes it work.
import { getMc } from './getMc.js';
import { renderMc } from './renderMc.js';
import { bindMc } from './bindMc.js';

function initMorse() {
  const root = document.getElementById('mc-app');
  if (!root) return;
  const ctx = { root, store: getMc(), view: 'home', run: null, result: null };
  bindMc(ctx);
  renderMc(ctx, 'none');
}

initMorse();
