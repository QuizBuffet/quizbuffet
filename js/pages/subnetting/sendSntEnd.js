// Sends subnet_drill for every drill with at least SUBNET.MIN_REPORT answers since its last
// report (on pagehide or when the tab is hidden). Counts only, never the answers.
import { SUBNET } from '../../data/subnetting.js';
import { trackEvent } from '../../analytics/trackEvent.js';

export function sendSntEnd(ctx) {
  for (const [drill, s] of Object.entries(ctx.score)) {
    const answered = s.answered - s.sentA;
    if (answered < SUBNET.MIN_REPORT) continue;
    trackEvent('subnet_drill', { drill, answered, correct: s.correct - s.sentC, transport_type: 'beacon' });
    s.sentA = s.answered;
    s.sentC = s.correct;
  }
}
