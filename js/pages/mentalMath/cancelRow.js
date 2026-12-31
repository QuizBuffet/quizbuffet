// A row of plus and minus with the same number added and taken away: that pair goes first (owner's
// review, 2026-12-30: 507 + 351 − 351 is 507). { line, x } with x the row that is left, or null.
const M = '\u2212';

export function cancelRow(x) {
  if (!/^\d+([+-]\d+)+$/.test(x)) return null;
  const n = x.match(/[+-]?\d+/g).map(Number);
  for (let i = 0; i < n.length; i++) {
    for (let j = i + 1; j < n.length; j++) {
      if (n[i] + n[j] || !n[i]) continue;
      const left = n.filter((v, k) => k !== i && k !== j);
      let sum = 0;
      if (!left.length || left.some(v => { sum += v; return sum < 0; })) continue;
      const say = (v, first) => `${v < 0 ? `${M} ` : first ? '' : '+ '}${Math.abs(v)}`;
      return { line: `${say(n[i], i === 0)} and ${say(n[j])} cancel`, x: left.map((v, k) => (k && v >= 0 ? `+${v}` : `${v}`)).join('') };
    }
  }
  return null;
}
