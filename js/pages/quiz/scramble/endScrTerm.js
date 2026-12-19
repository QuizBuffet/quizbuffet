// Ends the current term as 'solved' (points: scrPoints.js, streak +1) or 'skipped' (no points,
// streak back to 0), records it in the round and redraws with the term and its definition.
import { termLetters } from './termLetters.js';
import { scrPoints } from './scrPoints.js';
import { saveScrRun } from './saveScrRun.js';

export function endScrTerm(ctx, state) {
  const { s } = ctx;
  const cur = s.cur;
  const term = ctx.byKey[s.keys[s.i]];
  cur.state = state;
  if (state === 'solved') {
    const pts = scrPoints(termLetters(term.a).length, (Date.now() - cur.t0) / 1000, cur.hints);
    cur.pts = pts;
    s.score += pts.total;
    s.streak++;
    s.bestStreak = Math.max(s.bestStreak, s.streak);
    s.res.push({ a: term.a, p: pts.total });
  } else {
    s.streak = 0;
    s.res.push({ a: term.a, p: null });
  }
  saveScrRun(s);
  ctx.show();
}
