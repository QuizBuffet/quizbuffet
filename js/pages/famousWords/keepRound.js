// The round on screen, kept in this tab's sessionStorage so a reload brings the player back to it
// in full screen (the same rule as Mental math).
const KEY = 'qbs_fw_round';

export function keepRound(ctx) {
  try {
    if (ctx.view !== 'run' && ctx.view !== 'end') { sessionStorage.removeItem(KEY); return; }
    sessionStorage.setItem(KEY, JSON.stringify({ view: ctx.view, run: ctx.run, result: ctx.result || null }));
  } catch { /* private mode or full storage: a reload starts at home */ }
}

export function takeRound() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}
