// Compact "Study next" box: one course link, plus a lab link once cert.studyNextLab is set.
import { udemyCourseLink } from './udemyCourseLink.js';
import { labLink } from './labLink.js';
import { studyLinkHTML } from './studyLinkHTML.js';

export function studyNextHTML(cert) {
  const links = [udemyCourseLink(cert), labLink(cert)].filter(Boolean);
  return `
    <div class="affiliate-section study-next">
      <div class="affiliate-title">Study next</div>
      <div class="affiliate-links">
        ${links.map(studyLinkHTML).join('')}
      </div>
      <p class="affiliate-disclosure">Affiliate links: we may earn a small commission at no extra cost to you.</p>
    </div>`;
}
