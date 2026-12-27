// Ends a finished run: a book page is counted (and may finish the book), the page of the day is
// counted once, a lesson's result is kept when passed, the sample page and a keys drill count
// for nothing; new badges are marked; then the result screen is drawn with its main button
// focused, so Enter goes straight on. ctx.done = { kind, wpm, acc, best, errors, badges, and by
// kind: page: finished, page (its number), prevTop (best page speed before it), avgAcc (the
// book's accuracy before it, null on its first page), prevErr (wrong keys on the page before,
// null when none), slow (its slowest keys); lesson: lesson, passed; drill: slow (its keys) }.
import { flashDay } from '../quiz/flash/flashDay.js';
import { runStats } from './runStats.js';
import { recordPage } from './recordPage.js';
import { recordDay } from './recordDay.js';
import { recordLesson } from './recordLesson.js';
import { awardBadges } from './awardBadges.js';
import { bookAverages } from './bookAverages.js';
import { slowKeys } from './slowKeys.js';
import { saveTyping } from './saveTyping.js';
import { lessonsFor } from './lessonsFor.js';
import { kbOf } from './kbOf.js';
import { renderTyp } from './renderTyp.js';

function endPage(ctx, run, wpm, done) {
  const book = ctx.books.find(b => b.slug === ctx.slug);
  const st = ctx.store.books[book.slug];
  const had = st.p > 0 && st.c > 0;
  done.prevTop = ctx.store.top || 0;
  done.avgAcc = had ? bookAverages(st).acc : null;
  done.prevErr = had && st.le >= 0 ? st.le : null;
  done.slow = slowKeys(run);
  done.finished = recordPage(ctx, book, run, wpm);
  done.page = st.p;
}

export function endRun(ctx) {
  const run = ctx.run;
  const { wpm, acc } = runStats(run);
  const done = { kind: run.kind, wpm, acc, best: run.best, errors: run.errors, badges: [] };
  if (run.kind === 'page') endPage(ctx, run, wpm, done);
  if (run.kind === 'day') recordDay(ctx, run, wpm, acc);
  if (run.kind === 'lesson') { done.lesson = run.lesson; done.passed = recordLesson(ctx, lessonsFor(kbOf(ctx))[run.lesson], wpm, acc); }
  if (run.kind === 'drill') done.slow = run.keys || [];
  if (run.kind !== 'try' && run.kind !== 'drill') {
    done.badges = awardBadges(ctx.store, kbOf(ctx), flashDay());
    if (done.badges.length) saveTyping(ctx.store);
  }
  ctx.done = done;
  ctx.run = null;
  ctx.view = 'done';
  renderTyp(ctx, 'auto');
}
