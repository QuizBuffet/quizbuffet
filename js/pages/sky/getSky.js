// This browser's constellations record: localStorage.qb_sky = { step (1-based, the step being
// learned), plays, best: { learn, name, star, season } (most right in a round) }.
export function getSky() {
  try { return { step: 1, plays: 0, best: {}, ...JSON.parse(localStorage.getItem('qb_sky') || '{}') }; } catch { return { step: 1, plays: 0, best: {} }; }
}
