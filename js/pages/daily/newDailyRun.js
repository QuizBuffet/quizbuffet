// A fresh run over the daily's questions (stored by key, see loadDailyQuestions.js).
import { sdKey } from '../quiz/sudden/sdKey.js';

export function newDailyRun(ctx) {
  return { day: ctx.day, keys: ctx.qs.map(sdKey), res: [], chosen: [], pending: false, done: false };
}
