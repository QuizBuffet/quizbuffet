// This browser's "Is this rude?" record: localStorage.qb_manners = { best, plays, last: { d, score } }.
export function getMn() {
  try { return { best: 0, plays: 0, ...JSON.parse(localStorage.getItem('qb_manners') || '{}') }; } catch { return { best: 0, plays: 0 }; }
}
