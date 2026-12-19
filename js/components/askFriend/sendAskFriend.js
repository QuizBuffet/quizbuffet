// Sends the ask_friend event: cert, domain, question_id ("<cert>/<domain>#<id>"), placement
// and method. Never question or answer text.
import { trackEvent } from '../../analytics/trackEvent.js';

export function sendAskFriend(box, method) {
  const qid = box.dataset.af;
  trackEvent('ask_friend', {
    cert: qid.slice(0, qid.indexOf('/')),
    domain: qid.slice(qid.indexOf('/') + 1, qid.lastIndexOf('#')),
    question_id: qid,
    placement: box.dataset.afAt,
    method,
  });
}
