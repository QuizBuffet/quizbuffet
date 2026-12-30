// This browser's piano record: localStorage.qb_piano = { step (the highest open step), passed:
// { <step>: day passed }, best: { <step>: best right in a round }, plays }.
export function getPn() {
  const empty = { step: 1, passed: {}, best: {}, plays: 0 };
  try { return { ...empty, ...JSON.parse(localStorage.getItem('qb_piano') || '{}') }; } catch { return empty; }
}
