// Starts a book challenge, or gives a started book a new deadline (its place, counts and
// first start day are kept). The deadline runs `days` days from today, today included.
import { flashDay } from '../quiz/flash/flashDay.js';
import { saveTyping } from './saveTyping.js';
import { trackEvent } from '../../analytics/trackEvent.js';

export function startChallenge(ctx, slug, days, pace) {
  const today = flashDay();
  const old = ctx.store.books[slug];
  const keep = old && !old.f;
  ctx.store.books[slug] = keep
    ? { ...old, s: today, d: days }
    : { p: 0, s: today, s0: today, d: days, c: 0, e: 0, ms: 0, log: {} };
  saveTyping(ctx.store);
  if (!keep) trackEvent('typing_challenge_start', { book: slug, days, pace });
}
