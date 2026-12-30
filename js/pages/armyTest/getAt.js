// This browser's 1917 Army test record: localStorage.qb_army = { best, plays, last: { d, score } }.
export function getAt() {
  try { return { best: 0, plays: 0, ...JSON.parse(localStorage.getItem('qb_army') || '{}') }; } catch { return { best: 0, plays: 0 }; }
}
