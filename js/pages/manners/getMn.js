// This browser's "Is this rude?" record: localStorage.qb_manners = { plays, lap: { ids, got, ok } }
// (see lapFor). Older fields (best, last: a best round of ten) are ignored.
export function getMn() {
  try {
    const s = JSON.parse(localStorage.getItem('qb_manners') || '{}');
    return { plays: s.plays || 0, lap: Array.isArray(s.lap?.ids) && Array.isArray(s.lap.got) ? s.lap : null };
  } catch { return { plays: 0, lap: null }; }
}
