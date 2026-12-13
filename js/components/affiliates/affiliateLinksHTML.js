// Full "Recommended Study Resources" list for a cert page: Udemy course(s), lab, then cert.affiliates.
import { udemyDeepLink } from './udemyDeepLink.js';
import { udemyCourseLink } from './udemyCourseLink.js';
import { labLink } from './labLink.js';
import { studyLinkHTML } from './studyLinkHTML.js';
import { t } from '../../i18n/t.js';

export function affiliateLinksHTML(cert) {
  if (!cert) return '';
  const extras = (cert.extraUdemyCourses || []).filter(c => c && c.url && c.label)
    .map(c => ({ provider: 'udemy', label: c.label, url: udemyDeepLink(c.url) }));
  const links = [udemyCourseLink(cert), ...extras, labLink(cert), ...(cert.affiliates || []).filter(a => a.url)].filter(Boolean);

  return `
    <div class="affiliate-section">
      <div class="affiliate-title">${t('aff.title')}</div>
      <div class="affiliate-links">
        ${links.map(studyLinkHTML).join('')}
      </div>
      <p class="affiliate-disclosure">${t('common.affiliateDisclosure')}</p>
    </div>`;
}
