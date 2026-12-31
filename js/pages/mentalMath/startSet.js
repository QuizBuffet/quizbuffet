// A lesson set (the next MM.SET problems of a lesson from where this device stopped; a finished
// lesson starts over) or today's Daily 10 (resumed at the first unanswered problem).
import { mmSound } from './mmSound.js';
import { MM } from '../../data/mentalMath.js';
import { etDay } from './etDay.js';
import { evalExpr } from './evalExpr.js';
import { dailySet } from './dailySet.js';
import { renderMm } from './renderMm.js';
import { endSet } from './endSet.js';
import { trackEvent } from '../../analytics/trackEvent.js';

export function startLesson(ctx, l) {
  const ls = ctx.lessons.find(x => x.l === l);
  if (!ls) return;
  const st = ctx.store.lessons[l] || (ctx.store.lessons[l] = { p: 0 });
  if (st.p >= ls.p.length) { st.p = 0; delete st.cur; }
  const list = ls.p.slice(st.p, st.p + MM.SET);
  // a set left halfway goes on at its next problem (answers kept in st.cur by answerSet)
  const res = Array.isArray(st.cur) ? st.cur.slice(0, list.length) : [];
  const i = Math.min(res.length, list.length - 1);
  ctx.run = { kind: 'lesson', lesson: l, topic: ls.topic, list, i, res, cur: list[i], last: null };
  if (res.length >= list.length) { ctx.run.last = { ok: !!res[i], p: list[i] }; endSet(ctx); return; }
  ctx.view = 'run';
  trackEvent('mental_math_start', { kind: 'lesson', lesson: l });
  mmSound('start');
  renderMm(ctx, 'top');
}

export function startDaily(ctx) {
  const day = etDay();
  const dd = ctx.store.dd && ctx.store.dd.d === day ? ctx.store.dd : (ctx.store.dd = { d: day, res: [] });
  if (dd.done) { ctx.view = 'home'; renderMm(ctx, 'top'); return; }
  const list = dailySet(day).map(p => ({ ...p, a: evalExpr(p.x) }));
  ctx.run = { kind: 'daily', day, list, i: dd.res.length, res: dd.res.slice(), cur: list[dd.res.length], last: null };
  ctx.view = 'run';
  trackEvent('mental_math_start', { kind: 'daily' });
  mmSound('start');
  renderMm(ctx, 'top');
}
