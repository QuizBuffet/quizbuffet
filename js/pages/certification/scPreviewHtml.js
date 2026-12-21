// Supercharge preview card: a grid of the real extra ways to study this test, each with one line.
// The available panel modes come from the registry (word-scramble only where the test has enough
// terms, modeFitsTest); a locked one shows how it unlocks. Then the two tools for teachers and
// site owners that are not modes: a class quiz (/teachers/?t=) and Embed this quiz (#cert-embed).
import { MODES, SUPERCHARGE_LEVEL1_ANSWERS } from '../../data/modes.js';
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { modeFitsTest } from '../../utils/modeFitsTest.js';
import { getSuperchargeLevel } from '../../storage/getSuperchargeLevel.js';
import { t } from '../../i18n/t.js';

const lineFor = k => (t(k) === k ? '' : t(k));
const tile = (href, name, line, attrs = '') =>
  `<a class="cp-sc-tile" href="${href}"${attrs}><span class="cp-sc-name">${name}</span><span class="cp-sc-line">${line}</span></a>`;

export function scPreviewHtml(cert) {
  const progress = getSuperchargeLevel();
  const modes = MODES.filter(m => m.place === 'panel' && m.available && m.scopes.includes('cert') && modeFitsTest(m.id, cert.slug));
  const tiles = modes.map(m => (m.level <= progress.level
    ? tile(modeLaunchUrl(m.id, cert.slug), t(m.label), lineFor(`cert.pvLine.${m.id}`), ` data-mode="${m.id}"`)
    : `<div class="cp-sc-tile cp-sc-locked"><span class="cp-sc-name">${t(m.label)}</span><span class="cp-sc-line">${m.level === 1 ? t('supercharge.lock1', { count: SUPERCHARGE_LEVEL1_ANSWERS, done: progress.answered }) : t('supercharge.lock2')}</span></div>`));
  tiles.push(tile(`/teachers/?t=${cert.slug}`, t('cert.pvTeacher'), t('cert.pvLine.teacher')));
  tiles.push(tile('#cert-embed', t('embed.title'), t('cert.pvLine.embed'), ' data-open-embed'));
  return `<article class="cp-pv cp-pv-sc">
      <div class="cp-pv-head"><h2 class="cp-pv-title"><svg class="cp-pv-bolt" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/></svg>${t('supercharge.link')}</h2></div>
      <div class="cp-sc-grid">${tiles.join('')}</div>
    </article>`;
}
