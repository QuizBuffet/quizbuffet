// The three rubber-stamp buttons under the tray: Hint (bulb, -25; greyed once the term's hints
// are used up), Clear (Clear rack on wide screens) and Skip (Skip and reveal on wide screens),
// then the keyboard line (computers only, by CSS). Returns HTML.
import { SCRAMBLE } from '../../../data/scramble.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { SCR_BULB } from './scrIcons.js';

export function scrToolsHtml() {
  return `<div class="scr-tools">
      <button type="button" class="scr-stampbtn scr-den" data-act="hint">${SCR_BULB}<span>${t('scr.hint', { cost: fmtNum(SCRAMBLE.HINT_COST) })}</span></button>
      <button type="button" class="scr-stampbtn scr-den" data-act="clear"><span class="scr-wide">${t('scr.clearRack')}</span><span class="scr-narrow">${t('scr.clear')}</span></button>
      <button type="button" class="scr-stampbtn scr-tomb" data-act="skip"><span class="scr-wide">${t('scr.skipReveal')}</span><span class="scr-narrow">${t('scr.skip')}</span></button>
    </div>
    <p class="scr-keys">${t('scr.keys')}</p>`;
}
