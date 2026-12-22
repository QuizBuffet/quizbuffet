// "After this, try these": up to 3 same-vendor or same-category live certs, under a header with
// the WhatsApp share link (#cert-share), "Embed this quiz" (opens #cert-embed), the teacher link and,
// on networking tests (SUBNET.CERTS), the /subnetting/ practice tool.
import { certifications } from '../../data/certifications/index.js';
import { t } from '../../i18n/t.js';
import { cpHeadHtml } from './cpHeadHtml.js';
import { openEmbedControl } from './openEmbedControl.js';
import { renderWhatsappShare } from '../../components/share/renderWhatsappShare.js';
import { SUBNET } from '../../data/subnetting.js';

export function renderRelatedCerts(cert) {
  const el = document.getElementById('cert-related');
  if (!el) return;

  const sameVendor = certifications.filter(c => c.slug !== cert.slug && c.vendor === cert.vendor);
  const others = certifications.filter(c => c.slug !== cert.slug && c.vendor !== cert.vendor);
  const picks = [...sameVendor, ...others].slice(0, 3);
  const links = `<span id="cert-share"></span><a href="#cert-embed" data-open-embed>${t('embed.title')}</a><a href="/teachers/?t=${cert.slug}">${t('cert.teachLink')}</a>${SUBNET.CERTS.includes(cert.slug) ? `<a href="/subnetting/">${t('snt.certLink')}</a>` : ''}`;

  el.innerHTML = `
    <section class="cert-related cp-sec">
      ${cpHeadHtml(t('cert.relatedTitle', { code: cert.code }), 'related', `<div class="cp-links">${links}</div>`)}
      ${picks.length ? `<div class="cert-related-grid">
        ${picks.map(c => `
          <a class="cert-related-card" href="/${c.slug}/">
            <div class="cert-related-vendor">${c.vendor}</div>
            <div class="cert-related-name">${c.name}</div>
            ${c.tagline ? `<div class="cert-related-tag">${c.tagline}</div>` : ''}
            <span class="cert-related-go">${t('cert.relatedOpen')} <span aria-hidden="true">→</span></span>
          </a>`).join('')}
      </div>` : ''}
    </section>`;
  renderWhatsappShare(document.getElementById('cert-share'), 'cert', cert.slug);
  el.querySelector('[data-open-embed]').addEventListener('click', e => { e.preventDefault(); openEmbedControl(); });
}
