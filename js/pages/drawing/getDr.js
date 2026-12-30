// This browser's drawing and cursive progress, localStorage.qb_draw = { c: { <cursive item>: best
// trace score }, d: { <exercise>: best score }, p: { <prompt exercise>: day it was marked drawn } }.
export function getDr() {
  try {
    const s = JSON.parse(localStorage.getItem('qb_draw') || '{}');
    return { c: s.c || {}, d: s.d || {}, p: s.p || {} };
  } catch {
    return { c: {}, d: {}, p: {} };
  }
}
