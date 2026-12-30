// This browser's map game record: localStorage.qb_maps = { plays, best: { <mode>: right answers
// of a round }, got: { <mode>: [ids ever found or named] } }.
export function getMp() {
  try {
    const s = JSON.parse(localStorage.getItem('qb_maps') || '{}');
    return { plays: 0, ...s, best: s.best || {}, got: s.got || {} };
  } catch { return { plays: 0, best: {}, got: {} }; }
}
