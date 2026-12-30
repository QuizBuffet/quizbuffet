// Entry for the static /skills/knots/ page (scripts/build-knots.mjs). The build drew the home view
// with the buttons disabled; this makes them work and brings back a lesson or quiz after a reload.
import { getKn } from './getKn.js';
import { takeKept } from './takeKept.js';
import { renderKn } from './renderKn.js';
import { bindKn } from './bindKn.js';

function initKnots() {
  const root = document.getElementById('kn-app');
  if (!root) return;
  const ctx = { root, store: getKn(), view: 'home', lesson: null, quiz: null, result: null, timer: 0 };
  const kept = takeKept();
  if (kept && ['lesson', 'check', 'quiz'].includes(kept.view) && (kept.lesson || kept.quiz)) Object.assign(ctx, kept);
  bindKn(ctx);
  renderKn(ctx, ctx.view !== 'home');
}

initKnots();
