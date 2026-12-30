// Entry for the static /iq-test/ page (scripts/build-army-test.mjs). The build drew the start view
// with Start disabled; this fills in the best score and makes it work. The bank loads on Start.
import { getAt } from './getAt.js';
import { renderAt } from './renderAt.js';
import { bindAt } from './bindAt.js';

function initArmyTest() {
  const root = document.getElementById('at-app');
  if (!root) return;
  const ctx = { root, store: getAt(), view: 'home', run: null, tick: 0 };
  bindAt(ctx);
  renderAt(ctx, 'none');
}

initArmyTest();
