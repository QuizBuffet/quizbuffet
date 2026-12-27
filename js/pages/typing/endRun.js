// Ends a finished run: a book page is counted (and may finish the book), a lesson's result is
// kept when passed; then the result screen is drawn with its main button focused, so Enter
// goes straight on.
import { lessonsFor } from './lessonsFor.js';
import { kbOf } from './kbOf.js';
import { runStats } from './runStats.js';
import { recordPage } from './recordPage.js';
import { recordLesson } from './recordLesson.js';
import { renderTyp } from './renderTyp.js';

export function endRun(ctx) {
  const run = ctx.run;
  const { wpm, acc } = runStats(run);
  if (run.kind === 'page') {
    const finished = recordPage(ctx, ctx.books.find(b => b.slug === ctx.slug), run, wpm);
    ctx.done = { kind: 'page', wpm, acc, finished, best: run.best };
  } else {
    ctx.done = { kind: 'lesson', lesson: run.lesson, wpm, acc, best: run.best, passed: recordLesson(ctx, lessonsFor(kbOf(ctx))[run.lesson], wpm, acc) };
  }
  ctx.run = null;
  ctx.view = 'done';
  renderTyp(ctx, 'auto');
}
