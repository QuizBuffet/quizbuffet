// "My starred (N)" on a cert page (before #progress-summary, every domain) and a domain page
// (after #mode-entry, that domain): Practice starred (startStarredPractice) and the starred
// questions as a Flashcards deck (?mode=flashcards&deck=starred). Drawn only when at least one
// question is starred; ids lists the domain's question ids when known, to skip stale stars.
import { starredKeysFor } from './starredKeysFor.js';
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { starIcon } from './starIcon.js';
import { injectStarCss } from './injectStarCss.js';
import { startStarredPractice } from './startStarredPractice.js';

export function renderStarredEntry(cert, domainSlug = null, ids = null) {
  document.getElementById('starred-entry')?.remove();
  const keys = starredKeysFor(cert, domainSlug, ids);
  const anchor = document.getElementById(domainSlug ? 'mode-entry' : 'progress-summary');
  if (!keys.length || !anchor) return;
  injectStarCss();
  const el = document.createElement('div');
  el.id = 'starred-entry';
  const practice = modeLaunchUrl('practice', cert.slug, domainSlug);
  const flash = `${modeLaunchUrl('flashcards', cert.slug, domainSlug)}&deck=starred`;
  el.innerHTML = `<div class="qb-star"><span class="qb-star-lead">${starIcon(true)}${t('star.title', { count: keys.length, n: fmtNum(keys.length) })}</span>
    <a class="qb-star-go" href="${practice}" data-star="practice">${t('star.practice')}</a>
    <a class="qb-star-go" href="${flash}">${t('star.flash')}</a></div>`;
  el.querySelector('[data-star="practice"]').addEventListener('click', () => startStarredPractice(cert.slug, domainSlug, keys));
  if (domainSlug) anchor.after(el); else anchor.before(el);
}
