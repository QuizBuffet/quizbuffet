// This browser's knots progress: localStorage.qb_knots = { done: { <knot id>: day }, best, plays }
// (best and plays are the quiz's).
export function getKn() {
  try { return { done: {}, best: 0, plays: 0, ...JSON.parse(localStorage.getItem('qb_knots') || '{}') }; } catch { return { done: {}, best: 0, plays: 0 }; }
}
