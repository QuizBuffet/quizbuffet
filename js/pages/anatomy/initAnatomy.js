// Entry for the static /skills/anatomy/ page (scripts/build-anatomy.mjs). The build drew the
// home view for a new visitor (buttons disabled); this fills it from qb_anatomy, makes it work,
// and brings a reloaded round back full screen. See "Anatomy" in CLAUDE.md.
import { getAn } from './getAn.js';
import { renderAn } from './renderAn.js';
import { bindAn } from './bindAn.js';
import { takeRound } from './keepRound.js';
import { plateOf } from './plateOf.js';

function initAnatomy() {
  const root = document.getElementById('an-app');
  if (!root) return;
  const ctx = { root, store: getAn(), view: 'home', mode: 'find', run: null, result: null };
  bindAn(ctx);
  const kept = takeRound();
  const okRun = kept?.run && plateOf(kept.run.plate).id === kept.run.plate && kept.run.qi < kept.run.order.length;
  if (kept && (kept.view === 'done' ? kept.result : okRun)) {
    Object.assign(ctx, { view: kept.view, mode: kept.mode || 'find', run: kept.run, result: kept.result });
    renderAn(ctx, kept.run?.last ? 'next' : 'top');
    return;
  }
  renderAn(ctx, 'none');
}

initAnatomy();
