// This browser's Famous American words record: localStorage.qb_words = { best: { <mode>: right
// answers in the best round }, plays, right, total } (mode mix, who, finish or when).
export function getFw() {
  const base = { best: {}, plays: 0, right: 0, total: 0 };
  try { return { ...base, ...JSON.parse(localStorage.getItem('qb_words') || '{}') }; } catch { return base; }
}
