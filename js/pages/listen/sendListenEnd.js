// listen_session_end, once per Listen session, when the visitor stops (exit, Back, Escape,
// closing the tab) after hearing at least one question. questions = questions started.
import { trackEvent } from '../../analytics/trackEvent.js';

export function sendListenEnd(ctx) {
  if (ctx.ended || !ctx.heard.size) return;
  ctx.ended = true;
  trackEvent('listen_session_end', { cert: ctx.cert, domain: ctx.domain, questions: ctx.heard.size });
}
