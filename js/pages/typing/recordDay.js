// Counts the finished page of the day: toward the streak, the pages typed and the best speed,
// and keeps today's result (qb_typing.pd = { d day, w words a minute, a accuracy }). A second
// run on the same day changes nothing.
import { saveTyping } from './saveTyping.js';
import { countPage } from './countPage.js';

export function recordDay(ctx, run, wpm, acc) {
  const store = ctx.store;
  if (store.pd && store.pd.d === run.day) return;
  countPage(store, run.day, wpm);
  store.pd = { d: run.day, w: wpm, a: acc };
  if (wpm > 0) store.wpm = store.wpm ? Math.round(store.wpm * 0.7 + wpm * 0.3) : wpm;
  saveTyping(store);
  ctx.session.pages += 1;
}
