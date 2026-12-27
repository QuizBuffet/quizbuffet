// A run's speed and accuracy so far: wpm = characters typed / TYPING.WORD per minute of typing
// time, never over TYPING.WPM_MAX; acc = percent of the characters typed that were right on the first try.
import { TYPING } from '../../data/typing.js';

export function runStats(run) {
  const wpm = run.ms > 0 ? Math.min(TYPING.WPM_MAX, Math.round(run.pos / TYPING.WORD / (run.ms / 60000))) : 0;
  const tried = run.pos + (run.miss ? 1 : 0);
  const acc = tried > 0 ? Math.max(0, Math.round((tried - run.errors) / tried * 100)) : 100;
  return { wpm, acc };
}
