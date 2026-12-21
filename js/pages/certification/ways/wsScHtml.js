// The Supercharge part of "Ways to study": a bolt head, then one tile per extra way to study this
// test, each with art in its game's look. Modes come from the registry (available, cert scope,
// Word Scramble only where the test has enough terms, modeFitsTest); a Level 1 mode stays locked
// with its unlock rule until the visitor has answered enough questions (getSuperchargeLevel), the
// same rule as the Supercharge panel. Then Teacher quiz (/teachers/?t=) and Embed (#cert-embed).
import { MODES, SUPERCHARGE_LEVEL1_ANSWERS } from '../../../data/modes.js';
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { modeFitsTest } from '../../../utils/modeFitsTest.js';
import { getSuperchargeLevel } from '../../../storage/getSuperchargeLevel.js';
import { t } from '../../../i18n/t.js';
import { wsTileHtml } from './wsTileHtml.js';
import { wsArtScramble } from './wsArtScramble.js';
import { wsArtSudden } from './wsArtSudden.js';
import { wsArtDaily } from './wsArtDaily.js';
import { wsArtListen } from './wsArtListen.js';
import { wsArtTeacher } from './wsArtTeacher.js';
import { wsArtEmbed } from './wsArtEmbed.js';

const ART = { 'word-scramble': wsArtScramble, 'sudden-death': wsArtSudden, daily: wsArtDaily, listen: wsArtListen };
const BOLT = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/></svg>';

export function wsScHtml(cert) {
  const prog = getSuperchargeLevel();
  const tiles = Object.keys(ART)
    .map(id => MODES.find(m => m.id === id))
    .filter(m => m && m.available && m.place === 'panel' && m.scopes.includes('cert') && modeFitsTest(m.id, cert.slug))
    .map(m => {
      const locked = m.level > prog.level;
      const line = !locked ? t(`cert.pvLine.${m.id}`)
        : m.level === 1 ? t('supercharge.lock1', { count: SUPERCHARGE_LEVEL1_ANSWERS, done: prog.answered }) : t('supercharge.lock2');
      return wsTileHtml({ cls: `ws-t-${m.id}`, art: ART[m.id](cert), name: t(m.label), line, locked, href: modeLaunchUrl(m.id, cert.slug), attrs: ` data-mode="${m.id}"` });
    });
  tiles.push(wsTileHtml({ cls: 'ws-t-teacher', art: wsArtTeacher(), name: t('cert.pvTeacher'), line: t('cert.pvLine.teacher'), href: `/teachers/?t=${cert.slug}` }));
  tiles.push(wsTileHtml({ cls: 'ws-t-embed', art: wsArtEmbed(cert), name: t('embed.title'), line: t('cert.pvLine.embed'), href: '#cert-embed', attrs: ' data-open-embed' }));
  return `<div class="ws-sc-head"><span class="ws-bolt">${BOLT}</span><h3 class="ws-sc-title">${t('supercharge.link')}</h3><p class="ws-sc-note">${t('cert.waysScNote')}</p></div>
    <div class="ws-grid">${tiles.join('')}</div>`;
}
