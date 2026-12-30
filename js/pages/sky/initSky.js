// Entry for the static /skills/constellations/ page (scripts/build-sky.mjs). The build drew the
// start view with the buttons disabled; this draws it for this browser's step and makes it work.
// The figures load on Start.
import { getSky } from './getSky.js';
import { renderSky } from './renderSky.js';
import { bindSky } from './bindSky.js';

function initSky() {
  const root = document.getElementById('sky-app');
  if (!root) return;
  const ctx = { root, store: getSky(), view: 'home', run: null, figs: null };
  bindSky(ctx);
  renderSky(ctx, 'none');
}

initSky();
