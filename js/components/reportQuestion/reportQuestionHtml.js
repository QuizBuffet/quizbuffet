// The "Report this question" control for one question: a small toggle that opens a quick pick of
// reasons (no typed text), or "Thanks, reported" when this browser already reported it. Clicks
// are handled by one delegated listener (bindReportClicks.js), so any screen can drop this HTML in.
import { reportQid } from './reportQid.js';
import { bindReportClicks } from './bindReportClicks.js';
import { getReported } from '../../storage/getReported.js';
import { REPORT_REASONS } from '../../data/reportReasons.js';
import { t } from '../../i18n/t.js';

let n = 0;

export function reportQuestionHtml(question) {
  const ref = reportQid(question);
  if (!ref) return '';
  bindReportClicks();
  const attr = `data-rq="${ref.qid}"`;
  if (getReported().includes(ref.qid)) return `<div class="rq" ${attr}><p class="rq-done">${t('report.thanks')}</p></div>`;
  const id = `rq-panel-${++n}`;
  const reasons = REPORT_REASONS.map(r => `<button type="button" class="rq-reason" data-rq-reason="${r}">${t(`report.${r}`)}</button>`).join('');
  return `<div class="rq" ${attr}>
    <button type="button" class="rq-toggle" aria-expanded="false" aria-controls="${id}">${t('quiz.report')}</button>
    <div class="rq-panel" id="${id}" hidden>
      <p class="rq-pick">${t('report.pick')}</p>
      <div class="rq-reasons">${reasons}<button type="button" class="rq-cancel">${t('report.cancel')}</button></div>
      <p class="rq-note">${t('report.note')}</p>
    </div>
  </div>`;
}
