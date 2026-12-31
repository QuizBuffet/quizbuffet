// The end of a lesson set (the lesson moves on by the set; finished at its last problem) or of
// the Daily 10 (done for today): the day counts for the streak, badges, the event, the end screen.
import { endSounds } from './endSounds.js';
import { MM } from '../../data/mentalMath.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { recordDay } from './recordDay.js';
import { awardBadges } from './awardBadges.js';
import { saveMm } from './saveMm.js';
import { renderMm } from './renderMm.js';

export function endSet(ctx) {
  const run = ctx.run, store = ctx.store;
  const right = run.res.filter(Boolean).length;
  const perfect = right === run.res.length;
  let more = false;
  if (run.kind === 'lesson') {
    const ls = ctx.lessons.find(x => x.l === run.lesson);
    const st = store.lessons[run.lesson];
    st.p = Math.min(ls.p.length, (st.p || 0) + MM.SET);
    delete st.cur;
    if (st.p >= ls.p.length) st.done = true;
    more = st.p < ls.p.length;
    trackEvent('mental_math_lesson', { lesson: run.lesson, right, total: run.res.length });
  } else {
    store.dd.done = true;
    trackEvent('mental_math_daily', { score: right });
  }
  recordDay(store);
  const badges = awardBadges(store, ctx.lessons, { setDone: run.kind === 'lesson', perfect: run.kind === 'lesson' && perfect, daily: run.kind === 'daily' });
  saveMm(store);
  ctx.result = { kind: run.kind, lesson: run.lesson, topic: run.topic, res: run.res, more, badges };
  ctx.view = 'done';
  renderMm(ctx, 'top');
  endSounds(ctx, { badge: badges.length > 0 });
}
