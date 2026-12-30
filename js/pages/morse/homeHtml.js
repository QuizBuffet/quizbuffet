// The home view: one big Start (Read it at the player's Learn group), then Learn the letters,
// Tap it and Ciphers, and this browser's level and bests. The build draws it too, disabled.
import { t } from '../../i18n/t.js';
import { MORSE } from '../../data/morse.js';
import { esc } from '../mentalMath/esc.js';
import { learnGroups } from './learnGroups.js';
import { levelOf } from './levelOf.js';
import { soundNoteHtml } from './soundNoteHtml.js';

const big = (act, title, sub, dis) => `<button type="button" class="mm-bigbtn" data-act="${act}"${dis}><span class="mm-bigt">${esc(title)}</span><span class="mm-bigs">${esc(sub)}</span></button>`;

export function homeHtml(store, ready, soundOn = true) {
  const dis = ready ? '' : ' disabled';
  const groups = learnGroups(), g = levelOf(store);
  const chars = groups[g].chars.join(' ');
  const bests = ['read', 'tap', 'cipher'].filter(m => store.best[m] !== undefined)
    .map(m => t('mc.bestOne', { mode: t(`mc.mode.${m}`), right: store.best[m], total: MORSE.ROUND })).join(' · ');
  return `
      <div class="mm-big mc-start"><button type="button" class="mm-bigbtn mm-go" data-act="start"${dis}><span class="mm-bigt">${esc(t('mc.start'))}</span><span class="mm-bigs">${esc(t('mc.startSub', { n: g + 1, chars }))}</span></button></div>
      <div class="mc-modes">
        ${big('learn', t('mc.mode.learn'), t('mc.learnSub'), dis)}
        ${big('tap', t('mc.mode.tap'), t('mc.tapSub'), dis)}
        ${big('ciphers', t('mc.mode.cipher'), t('mc.cipherSub'), dis)}
      </div>
      <p class="mc-me">${esc(t('mc.level', { n: g + 1, total: groups.length }))}${bests ? ` · ${esc(bests)}` : ''}</p>
      ${soundNoteHtml(soundOn)}`;
}
