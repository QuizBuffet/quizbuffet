// Entry for the static /skills/famous-words/ page (scripts/build-famous-words.mjs). The build drew
// the home view with the buttons disabled; this fills in the best and makes it work. The lines
// load on Start. A reload in the middle of a round brings it back, full screen.
import { getFw } from './getFw.js';
import { renderFw } from './renderFw.js';
import { bindFw } from './bindFw.js';
import { loadBank } from './loadBank.js';
import { takeRound } from './keepRound.js';

function initFamousWords() {
  const root = document.getElementById('fw-app');
  if (!root) return;
  const ctx = { root, store: getFw(), view: 'home', run: null, result: null, bank: null };
  bindFw(ctx);
  const kept = takeRound();
  if (!kept) { renderFw(ctx, 'none'); return; }
  loadBank().then(bank => {
    ctx.bank = bank;
    const ids = [...(kept.run?.qs || []), ...(kept.result?.qs || [])].flatMap(q => (Array.isArray(q.l) ? q.l : [q.l]));
    if (ids.some(id => !bank.line[id])) throw new Error('stale round');
    Object.assign(ctx, { view: kept.view, run: kept.run, result: kept.result });
    renderFw(ctx);
  }).catch(() => renderFw(ctx, 'none'));
}

initFamousWords();
