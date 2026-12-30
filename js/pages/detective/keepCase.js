// The screen in play, kept in this tab's sessionStorage so a reload comes back to the same case
// (or the score card) in full screen, like Mental math. Leaving with the X clears it.
const KEY = 'qbs_dt_view';

export function keepCase(ctx) {
  try {
    if (ctx.view === 'case' || ctx.view === 'done') sessionStorage.setItem(KEY, JSON.stringify({ view: ctx.view, id: ctx.id || 0 }));
    else sessionStorage.removeItem(KEY);
  } catch { /* private mode: a reload starts at home */ }
}

export function takeCase() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}
