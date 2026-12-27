// Keeps a lesson's best passing result: [words a minute, accuracy]. A result under
// TYPING.PASS_ACC accuracy is not kept. Returns true when the lesson was passed.
import { TYPING } from '../../data/typing.js';
import { saveTyping } from './saveTyping.js';

export function recordLesson(ctx, lesson, wpm, acc) {
  ctx.session.lessons += 1;
  if (acc < TYPING.PASS_ACC) return false;
  const best = ctx.store.lessons[lesson.id];
  if (!best || wpm > best[0]) {
    ctx.store.lessons[lesson.id] = [wpm, acc];
    saveTyping(ctx.store);
  }
  return true;
}
