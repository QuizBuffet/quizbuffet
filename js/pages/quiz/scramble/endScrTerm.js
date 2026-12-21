// Ends the current term as 'solved' (points: scrPoints.js with the streak before it, streak +1)
// or 'skipped' (0 points, streak back to 0), stops its clock (cur.sec), records it in the round
// and redraws with the panel (stamp, points, term and definition, Next).
import { scrPoints } from './scrPoints.js';
import { scrSeconds } from './scrSeconds.js';
import { saveScrRun } from './saveScrRun.js';

export function endScrTerm(ctx, state) {
  const { s } = ctx;
  const cur = s.cur;
  const term = ctx.byKey[s.keys[s.i]];
  cur.sec = scrSeconds(cur);
  cur.state = state;
  if (state === 'solved') {
    const pts = scrPoints(cur.sec, cur.hints, s.streak);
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
