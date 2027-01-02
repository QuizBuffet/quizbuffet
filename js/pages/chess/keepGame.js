// The lesson on screen, kept in this tab's sessionStorage (the lesson and the moves made), so a
// reload brings the player back into it in full screen, as Mental math does.
const KEY = 'qbs_chess_game';

export function keepGame(ctx) {
  try {
    const g = ctx.view === 'play' && ctx.g;
    if (!g) { sessionStorage.removeItem(KEY); return; }
    sessionStorage.setItem(KEY, JSON.stringify({ li: g.li, uci: g.uci, over: g.over, guide: g.guide?.at, miss: g.miss }));
  } catch { /* private mode or full storage: a reload starts at the lesson list */ }
}

export function takeGame() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}
