// Best Sudden Death streaks for a scope (cert--__mix__ or cert--domain), kept apart:
// clean (no heart broken, no lifeline) and with help. One key, qb_sudden_best, for every test.
export function getSuddenBest(scope) {
  try {
    const all = JSON.parse(localStorage.getItem('qb_sudden_best')) || {};
    const b = all[scope] || {};
    return { clean: b.clean || 0, help: b.help || 0 };
  } catch (_) { return { clean: 0, help: 0 }; }
}
