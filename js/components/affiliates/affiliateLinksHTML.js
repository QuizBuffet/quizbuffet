// Full "Recommended Study Resources" list for a cert page: Udemy course(s), lab, then cert.affiliates.
import { udemyDeepLink } from './udemyDeepLink.js';
import { udemyCourseLink } from './udemyCourseLink.js';
import { labLink } from './labLink.js';
import { studyLinkHTML } from './studyLinkHTML.js';

export function affiliateLinksHTML(cert) {
  if (!cert) return '';
  const extras = (cert.extraUdemyCourses || []).filter(c => c && c.url && c.label)
    .map(c => ({ provider: 'udemy', label: c.label, url: udemyDeepLink(c.url) }));
  const links = [udemyCourseLink(cert), ...extras, labLink(cert), ...(cert.affiliates || []).filter(a => a.url)].filter(Boolean);

  return `
    <div class="affiliate-section">
      <div class="affiliate-title">Recommended Study Resources</div>
      <div class="affiliate-links">
        ${links.map(studyLinkHTML).join('')}
      </div>
      <p class="affiliate-disclosure">Affiliate links: we may earn a small commission at no extra cost to you.</p>
    </div>`;
}
