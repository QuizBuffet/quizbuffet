// The round on screen, kept in this tab's sessionStorage so a reload brings the player back to
// the same question (or result) in full screen.
const KEY = 'qbs_an_round';

export function keepRound(ctx) {
  try {
    if (ctx.view !== 'run' && ctx.view !== 'done') { sessionStorage.removeItem(KEY); return; }
    sessionStorage.setItem(KEY, JSON.stringify({ view: ctx.view, mode: ctx.mode, run: ctx.run, result: ctx.result || null }));
  } catch { /* private mode or full storage: a reload just starts at home */ }
}

export function takeRound() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}
