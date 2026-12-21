// Visible FAQ section. Mirrors the FAQPage JSON-LD already emitted by build-seo,
// so search snippets and on-page content align.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { cpHeadHtml } from './cpHeadHtml.js';

export function renderCertFAQ(cert, totalQ) {
  const el = document.getElementById('cert-faq');
  if (!el) return;

  const vars = { name: cert.name, code: cert.code, vendor: cert.vendor, domains: cert.domains.length };
  const faq = [
    {
      q: t('certFaq.freeQ', vars),
      a: totalQ ? t('certFaq.freeA', { ...vars, total: fmtNum(totalQ) }) : t('certFaq.freeAUnknown', vars),
    },
    {
      q: t('certFaq.countQ', vars),
      a: cert.details || t('certFaq.countAFallback', vars),
    },
    { q: t('certFaq.structureQ'), a: t('certFaq.structureA', vars) },
    { q: t('certFaq.wrongQ'), a: t('certFaq.wrongA') },
    { q: t('certFaq.saveQ'), a: t('certFaq.saveA') },
    { q: t('certFaq.nextQ'), a: t('certFaq.nextA') },
  ];

  el.innerHTML = `
    <section class="cert-faq cp-sec">
      ${cpHeadHtml(t('certFaq.title'), 'faq')}
      <div class="cert-faq-list">
        ${faq.map((f, i) => `
          <details class="cert-faq-item"${i === 0 ? ' open' : ''}>
            <summary>${f.q}</summary>
            <p>${f.a}</p>
          </details>`).join('')}
      </div>
    </section>`;
}
