// Records a new best streak ('clean' or 'help') for a scope (see getSuddenBest.js).
export function saveSuddenBest(scope, kind, streak) {
  try {
    const all = JSON.parse(localStorage.getItem('qb_sudden_best')) || {};
    all[scope] = { ...(all[scope] || {}), [kind]: streak };
    localStorage.setItem('qb_sudden_best', JSON.stringify(all));
  } catch (_) {}
}
