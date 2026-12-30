// Entry for the static /skills/periodic-table/ page (scripts/build-periodic-table.mjs). The build
// drew the home view for a new visitor with the buttons disabled; this fills it from qb_ptable and
// makes it work. See "Periodic table" in CLAUDE.md.
import { getPt } from './getPt.js';
import { renderPt } from './renderPt.js';
import { bindPt } from './bindPt.js';

function initPeriodicTable() {
  const root = document.getElementById('pt-app');
  if (!root) return;
  const ctx = { root, store: getPt(), view: 'home', run: null, result: null, sel: 0 };
  bindPt(ctx);
  renderPt(ctx, 'none');
}

initPeriodicTable();
