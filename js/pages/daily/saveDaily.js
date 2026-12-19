// Stores the counted run; a practice replay (ctx.practice) lives in memory only.
import { saveDailyRun } from '../../storage/saveDailyRun.js';

export function saveDaily(ctx) {
  if (!ctx.practice) saveDailyRun(ctx.scope, ctx.run);
}
