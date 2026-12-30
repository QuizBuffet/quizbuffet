// Entry for the static /skills/maps/ page (scripts/build-maps.mjs). The build drew the start view
// with its buttons disabled; this fills in this browser's record and makes them work. The map data
// loads on the first Start.
import { getMp } from './getMp.js';
import { renderMp } from './renderMp.js';
import { bindMp } from './bindMp.js';

function initMaps() {
  const root = document.getElementById('mp-app');
  if (!root) return;
  const ctx = { root, store: getMp(), view: 'home', run: null, data: {} };
  bindMp(ctx);
  renderMp(ctx);
}

initMaps();
