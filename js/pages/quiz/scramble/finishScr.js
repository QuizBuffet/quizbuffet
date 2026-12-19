// End of a round, once: keeps the best score for this scope (qb_scramble_best, kept through the
// 90-day reset) and sends scramble_complete. A reload of the done screen does not resend.
import { trackEvent } from '../../../analytics/trackEvent.js';
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';
import { getScrBest } from './getScrBest.js';

export function finishScr(ctx) {
  const { s } = ctx;
  if (s.sent) return;
  s.sent = true;
  s.prevBest = getScrBest(s.scope);
  if (s.score > s.prevBest) {
    try {
      const all = JSON.parse(localStorage.getItem('qb_scramble_best')) || {};
      all[s.scope] = s.score;
      localStorage.setItem('qb_scramble_best', JSON.stringify(all));
    } catch (_) {}
  }
  const { cert, domain } = splitStorageKey(s.scope);
  const solved = s.res.filter(r => r.p != null).length;
  trackEvent('scramble_complete', { cert, domain: domain === '__mix__' ? 'mix' : domain, solved, total: s.res.length, score: s.score });
}
