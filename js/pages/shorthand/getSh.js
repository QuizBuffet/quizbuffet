// This browser's shorthand record: localStorage.qb_sh = { u: { <lesson id>: [best right, total,
// passed 0 or 1] }, plays, g: show the guide on the write pad (default on) }.
export function getSh() {
  try { return { u: {}, plays: 0, g: true, ...JSON.parse(localStorage.getItem('qb_sh') || '{}') }; } catch { return { u: {}, plays: 0, g: true }; }
}
