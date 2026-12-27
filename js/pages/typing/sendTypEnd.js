// Sends typing_session when the visitor leaves (pagehide or a hidden tab) with at least one
// page or lesson finished since the last report. Counts and the device's speed only.
import { trackEvent } from '../../analytics/trackEvent.js';

export function sendTypEnd(ctx) {
  const s = ctx.session;
  const pages = s.pages - s.sentP;
  const lessons = s.lessons - s.sentL;
  if (pages + lessons < 1) return;
  trackEvent('typing_session', { pages, lessons, wpm: ctx.store.wpm || 0, transport_type: 'beacon' });
  s.sentP = s.pages;
  s.sentL = s.lessons;
}
