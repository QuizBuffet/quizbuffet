// Report this question inside the embed: one tap opens three reasons (no typed notes, so no
// personal details); a pick sends report_question and thanks the visitor.
import { trackEvent } from '../analytics/trackEvent.js';

const REASONS = [['wrong_answer', 'reasonWrong'], ['confusing', 'reasonConfusing'], ['typo', 'reasonTypo']];

export function bindEmbedReport(state, q) {
  const btn = document.getElementById('eb-report');
  const box = document.getElementById('eb-reasons');
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    box.innerHTML = open ? `<div class="eb-reasons"><p>${state.T('reportQ')}</p><div class="eb-row">${
      REASONS.map(([id, key]) => `<button type="button" class="eb-link" data-reason="${id}">${state.T(key)}</button>`).join('')
    }</div></div>` : '';
    box.querySelectorAll('[data-reason]').forEach(b => b.addEventListener('click', () => {
      const [domain, id] = q.k.split('#');
      trackEvent('report_question', { cert: state.slug, domain, question_id: `${state.slug}/${domain}#${id}`, reason: b.dataset.reason, placement: 'embed' });
      btn.remove();
      box.innerHTML = `<p class="eb-report" role="status">${state.T('reportThanks')}</p>`;
    }));
  });
}
