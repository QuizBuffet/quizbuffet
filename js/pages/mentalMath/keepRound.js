// The round on screen, kept in this tab's sessionStorage so a reload brings the player back to it
// in full screen (owner 2026-12-30: a refresh took you out of the game). A challenge keeps its
// clock (the deadline is a time, so a reload does not stop it); a problem held after an answer
// comes back as a fresh one.
const KEY = 'qbs_mm_round';

export function keepRound(ctx) {
  try {
    const full = ctx.view === 'run' || ctx.view === 'card' || ctx.view === 'done';
    if (!full) { sessionStorage.removeItem(KEY); return; }
    const run = ctx.run && { ...ctx.run, used: ctx.run.used ? [...ctx.run.used] : undefined, deadline: ctx.run.deadline === Infinity ? 'inf' : ctx.run.deadline };
    sessionStorage.setItem(KEY, JSON.stringify({ view: ctx.view, run, result: ctx.result || null }));
  } catch { /* private mode or full storage: a reload just starts at home */ }
}

export function takeRound() {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (!s) return null;
    if (s.run) {
      s.run.used = new Set(s.run.used || []);
      if (s.run.deadline === 'inf') s.run.deadline = Infinity;
    }
    return s;
  } catch { return null; }
}
