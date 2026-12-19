// Sends the report_question event (cert, domain, question_id, reason; never question text or
// anything typed), remembers it, and swaps the control for "Thanks, reported".
import { trackEvent } from '../../analytics/trackEvent.js';
import { markReported } from '../../storage/markReported.js';
import { t } from '../../i18n/t.js';

export function sendReport(box, reason) {
  const qid = box.dataset.rq;
  const slash = qid.indexOf('/');
  const hash = qid.lastIndexOf('#');
  trackEvent('report_question', {
    cert: qid.slice(0, slash),
    domain: qid.slice(slash + 1, hash),
    question_id: qid,
    reason,
  });
  markReported(qid);
  box.innerHTML = `<p class="rq-done" role="status" tabindex="-1">${t('report.thanks')}</p>`;
  box.querySelector('.rq-done').focus();
}
