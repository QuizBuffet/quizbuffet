// Wires the Supercharge panel's My starred row (starredRowHtml): sets the starred practice session
// of this cert or domain (startStarredPractice) just before the link is followed.
import { certifications } from '../../data/certifications/index.js';
import { starredKeysFor } from './starredKeysFor.js';
import { startStarredPractice } from './startStarredPractice.js';

export function bindStarredRow(el, certSlug, domainSlug) {
  el.querySelector('[data-sc-star]')?.addEventListener('click', () => {
    const cert = certifications.find(c => c.slug === certSlug);
    if (cert) startStarredPractice(certSlug, domainSlug, starredKeysFor(cert, domainSlug));
  });
}
