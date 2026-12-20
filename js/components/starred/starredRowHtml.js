// The "My starred (N)" row in the Supercharge panel's level-0 group on a cert or domain page:
// a link to the practice quiz of that scope, set to the starred questions on click
// (bindStarredRow). '' when the scope has no stars. No data-mode: it is practice, not a mode.
import { certifications } from '../../data/certifications/index.js';
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { starredKeysFor } from './starredKeysFor.js';
import { starIcon } from './starIcon.js';
import { injectStarCss } from './injectStarCss.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function starredRowHtml(certSlug, domainSlug) {
  const cert = certifications.find(c => c.slug === certSlug);
  const n = cert ? starredKeysFor(cert, domainSlug).length : 0;
  if (!n) return '';
  injectStarCss();
  return `<li class="sc-star-row"><a href="${modeLaunchUrl('practice', certSlug, domainSlug)}" class="sc-mode" data-sc-star="1">${starIcon(true)}${t('star.scRow', { count: n, n: fmtNum(n) })}</a></li>`;
}
