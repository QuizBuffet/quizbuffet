// The round on screen, kept in this tab's sessionStorage so a reload brings the player back to it
// in full screen (as Mental math does).
const KEY = 'qbs_fq_round';

export function keepRound(ctx) {
  try {
    if (ctx.view === 'home') { sessionStorage.removeItem(KEY); return; }
    sessionStorage.setItem(KEY, JSON.stringify({ view: ctx.view, run: ctx.run, result: ctx.result || null, sel: ctx.sel }));
  } catch { /* private mode: a reload just starts at home */ }
}

export function takeRound() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}
