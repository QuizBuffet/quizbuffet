// flashcard_session_end, once per deck session that reviewed at least one card: sent when the
// last card is graded, or on Exit mid-session. A reload of the same session does not resend.
import { trackEvent } from '../../../analytics/trackEvent.js';
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';
import { saveFlashSession } from './saveFlashSession.js';

export function sendFlashEnd(s) {
  if (!s || s.sent || !s.reviewed) return;
  s.sent = true;
  saveFlashSession(s);
  const { cert, domain } = splitStorageKey(s.scope);
  trackEvent('flashcard_session_end', { cert, domain: domain === '__mix__' ? 'mix' : domain, reviewed: s.reviewed, knew: s.knew, score: s.score || 0 });
}
