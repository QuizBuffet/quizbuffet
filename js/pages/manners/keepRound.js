// A reload keeps the round (owner 2026-12-30, the same rule as mental math): every draw of a round
// or its score card is saved to sessionStorage.qbs_mn_round as situation ids and answers, and
// initManners resumes it full screen. Leaving with the X or Escape clears it.
const KEY = 'qbs_mn_round';

export function keepRound(ctx) {
  try {
    if (ctx.view === 'run') sessionStorage.setItem(KEY, JSON.stringify({ v: 'run', ids: ctx.run.items.map(s => s.id), i: ctx.run.i, got: ctx.run.got }));
    else if (ctx.view === 'done') sessionStorage.setItem(KEY, JSON.stringify({ v: 'done', r: { ...ctx.result, items: ctx.result.items.map(s => s.id) } }));
    else sessionStorage.removeItem(KEY);
  } catch { /* private mode: a reload starts over */ }
}

export function readRound() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}
