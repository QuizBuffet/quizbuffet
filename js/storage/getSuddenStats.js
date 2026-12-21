// Sudden Death counts for a scope (cert--__mix__ or cert--domain), counted from 2026-12-21 on:
// runs finished and misses per domain (heart-saved and final). One key, qb_sudden_stats, kept
// through the 90-day inactivity reset like qb_sudden_best. Empty until a run has been played.
export function getSuddenStats(scope) {
  try {
    const s = (JSON.parse(localStorage.getItem('qb_sudden_stats')) || {})[scope] || {};
    return { runs: s.runs || 0, miss: s.miss || {} };
  } catch (_) { return { runs: 0, miss: {} }; }
}
