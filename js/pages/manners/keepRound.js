// A reload keeps the screen (owner 2026-12-30, the same rule as mental math): sessionStorage
// .qbs_mn_round = { v: 'run', i, from } or { v: 'done', from, to }; the answers are in the lap
// (localStorage.qb_manners). Leaving with the X or Escape clears it.
const KEY = 'qbs_mn_round';

export function keepRound(ctx) {
  try {
    if (ctx.view === 'run') sessionStorage.setItem(KEY, JSON.stringify({ v: 'run', i: ctx.run.i, from: ctx.run.from }));
    else if (ctx.view === 'done') sessionStorage.setItem(KEY, JSON.stringify({ v: 'done', from: ctx.result.from, to: ctx.result.seen }));
    else sessionStorage.removeItem(KEY);
  } catch { /* private mode: a reload starts at the start page */ }
}

export function readRound() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}
