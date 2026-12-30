// Entry for the static /skills/piano/ page (scripts/build-piano.mjs). The build drew the home view
// for a new visitor (buttons disabled); this fills it from qb_piano and makes it work.
import { getPn } from './getPn.js';
import { renderPn } from './renderPn.js';
import { bindPn } from './bindPn.js';

function initPiano() {
  const root = document.getElementById('pn-app');
  if (!root) return;
  const ctx = { root, store: getPn(), view: 'home', run: null };
  bindPn(ctx);
  renderPn(ctx);
}

initPiano();
