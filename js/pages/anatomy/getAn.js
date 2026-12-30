// This browser's anatomy record: localStorage.qb_anatomy = { best: { <plate>: { find, name } }, plays }.
export function getAn() {
  try { return { best: {}, plays: 0, ...JSON.parse(localStorage.getItem('qb_anatomy') || '{}') }; } catch { return { best: {}, plays: 0 }; }
}
