// The screen on show, kept in this tab's sessionStorage so a reload comes back to it in full
// screen (the owner's rule after Mental math). A drawing is not kept: a checked write question
// comes back with its verdict and the model only.
const KEY = 'qbs_sh_round';

export function keepRound(ctx) {
  try {
    if (ctx.view === 'home') { sessionStorage.removeItem(KEY); return; }
    sessionStorage.setItem(KEY, JSON.stringify({ view: ctx.view, unit: ctx.unit || null, run: ctx.run, result: ctx.result || null }));
  } catch { /* private mode or full storage: a reload starts at home */ }
}

export function takeRound() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}
