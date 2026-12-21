// Adds one to a Sudden Death count for a scope (see getSuddenStats.js): a finished run
// (domain omitted) or a miss on a domain.
export function countSuddenStat(scope, domain = '') {
  try {
    const all = JSON.parse(localStorage.getItem('qb_sudden_stats')) || {};
    const s = all[scope] || { runs: 0, miss: {} };
    if (domain) s.miss = { ...(s.miss || {}), [domain]: ((s.miss || {})[domain] || 0) + 1 };
    else s.runs = (s.runs || 0) + 1;
    all[scope] = s;
    localStorage.setItem('qb_sudden_stats', JSON.stringify(all));
  } catch (_) {}
}
