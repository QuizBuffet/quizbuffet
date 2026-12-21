// The dark "Exam format" box beside "About this certification": the cert's `exam` facts (the
// same values as the static "Exam at a Glance" table, from the full bundle), else its `details`
// line, then the official sources. Returns '' when the cert has none of them.
import { t } from '../../i18n/t.js';

export function examBoxHtml(cert) {
  const e = cert.exam || {};
  const rows = [
    [t('cert.examName'), cert.code],
    [t('seo.cert.examQuestions'), e.questions],
    [t('seo.cert.examTime'), typeof e.minutes === 'number' ? t('seo.cert.examMinutes', { count: e.minutes }) : e.minutes],
    [t('seo.cert.examPassing'), e.passing],
    [t('seo.cert.examCost'), e.cost],
    [t('seo.cert.examDelivery'), e.delivery],
    [t('seo.cert.examValidity'), e.validity],
    [t('seo.cert.examPrereq'), e.prerequisites],
    [t('seo.cert.examRetake'), e.retake],
  ].filter(([, v]) => v !== undefined && v !== null && v !== '');
  const hasExam = rows.length > 1;
  const sources = (Array.isArray(cert.officialSources) ? cert.officialSources : [])
    .concat(!cert.officialSources?.length && e.source ? [{ url: e.source, label: t('cert.examSourceLabel') }] : []);
  if (!hasExam && !cert.details && !sources.length) return '';
  const cell = ([k, v]) => `<div class="cp-exam-cell${String(v).length > 34 ? ' cp-exam-wide' : ''}"><dt>${k}</dt><dd>${v}</dd></div>`;
  return `<aside class="cp-exam" aria-labelledby="cp-exam-title">
      <h3 class="cp-exam-kicker" id="cp-exam-title">${t('cert.examBoxTitle')}</h3>
      ${hasExam ? `<dl class="cp-exam-grid">${rows.map(cell).join('')}</dl>` : `<p class="cp-exam-details">${cert.details || ''}</p>`}
      ${sources.length ? `<p class="cp-exam-src">${t('cert.officialSources')} ${sources.map(s => `<a href="${s.url}" target="_blank" rel="noopener nofollow">${s.label} <span aria-hidden="true">→</span></a>`).join(' · ')}</p>` : ''}
    </aside>`;
}
