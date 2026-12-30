// This browser's Morse record: localStorage.qb_morse = { lv Learn groups passed, plays,
// best: { read, tap, cipher } (most right in a round of MORSE.ROUND), g: { <group>: best } }.
export function getMc() {
  const base = { lv: 0, plays: 0, best: {}, g: {} };
  try { return { ...base, ...JSON.parse(localStorage.getItem('qb_morse') || '{}') }; } catch { return base; }
}
