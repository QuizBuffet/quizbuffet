// This browser's periodic table record: localStorage.qb_ptable = { step (1 to 3), plays,
// best: { <mode or mix>: right answers in a round } }.
export function getPt() {
  try {
    const s = JSON.parse(localStorage.getItem('qb_ptable') || '{}');
    return { step: [1, 2, 3].includes(s.step) ? s.step : 1, plays: s.plays || 0, best: s.best || {} };
  } catch { return { step: 1, plays: 0, best: {} }; }
}
