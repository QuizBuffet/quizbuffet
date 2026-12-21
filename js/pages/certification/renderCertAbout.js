// "About this certification" (#cert-about): the cert's about text and the byline on the left,
// the dark Exam format box (examBoxHtml) on the right. Drawn first from the light bundle (heading
// only) and again once the cert's full file (about, details, exam, sources) has loaded.
import { cpHeadHtml } from './cpHeadHtml.js';
import { examBoxHtml } from './examBoxHtml.js';
import { t } from '../../i18n/t.js';
import { fmtDate } from '../../i18n/fmtDate.js';

export function renderCertAbout(cert) {
  const el = document.getElementById('cert-about');
  if (!el) return;
  // The bank's own git date (bankDate, build-certs.mjs), the same date as the sitemap lastmod.
  const iso = cert.bankDate || new Date().toISOString().slice(0, 10);
  const box = examBoxHtml(cert);
  el.innerHTML = `<section class="cp-sec cp-about${box ? '' : ' cp-about-solo'}">
      <div class="cp-about-text">
        ${cpHeadHtml(t('cert.aboutTitle'), 'about')}
        ${cert.about ? `<p class="cert-about-lead">${cert.about}</p>` : ''}
        <p class="cert-byline"><time datetime="${iso}">${t('cert.lastUpdated', { date: fmtDate(new Date(`${iso}T12:00:00Z`), 'long') })}</time></p>
      </div>
      ${box}
    </section>`;
}
