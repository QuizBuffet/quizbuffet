// This browser's flag quiz record: localStorage.qb_wflags = { plays, best: { "<mode>-<region>": right } }.
// (Not qb_flags_: that prefix is the practice quiz's review flags.)
export function getFq() {
  try { return { plays: 0, best: {}, ...JSON.parse(localStorage.getItem('qb_wflags') || '{}') }; } catch { return { plays: 0, best: {} }; }
}
