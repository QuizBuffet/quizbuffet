// Mental math progress on this device: localStorage.qb_mm = { best challenge score, bestRight,
// cb longest combo, plays, lessons: { <lesson>: { p next problem, r right, a answered, done,
// perfect } }, dl: { <local day>: 1 } (60 days), sb best day streak, bd: { <badge>: day earned },
// dd: { d UTC day, res: [1|0...], keys, done } today's Daily 10 }. Kept through the 90-day reset.
export function getMm() {
  let v = null;
  try { v = JSON.parse(localStorage.getItem('qb_mm')); } catch (_) { /* unreadable: start fresh */ }
  if (!v || typeof v !== 'object') v = {};
  if (!v.lessons || typeof v.lessons !== 'object') v.lessons = {};
  if (!v.dl || typeof v.dl !== 'object') v.dl = {};
  if (!v.bd || typeof v.bd !== 'object') v.bd = {};
  return v;
}
