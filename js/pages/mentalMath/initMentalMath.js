// Entry for the static /mental-math/ page (scripts/build-mental-math.mjs). The build drew the
// home view for a new visitor (buttons disabled); this fills it from qb_mm and makes it work.
// The book's lessons load only when Learn it is opened. See "Mental math" in CLAUDE.md.
import { getMm } from './getMm.js';
import { renderMm } from './renderMm.js';
import { bindMm } from './bindMm.js';
import { endChallenge } from './endChallenge.js';

function initMentalMath() {
  const root = document.getElementById('mm-app');
  if (!root) return;
  const ctx = { root, store: getMm(), view: 'home', run: null, lessons: null, tick: 0 };
  ctx.onTimeUp = () => endChallenge(ctx);
  bindMm(ctx);
  renderMm(ctx, 'none');
  root.classList.add('mm-on');
}

initMentalMath();
