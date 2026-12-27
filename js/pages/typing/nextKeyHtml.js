// The "Next key" line for a character on a keyboard layout: the key (Space bar and Enter by
// name, Shift or AltGr when it is needed, a dead key and then the letter for an accent like \u00ea) and the finger that types it.
import { t } from '../../i18n/t.js';
import { typEsc } from './typEsc.js';
import { charKey } from './charKey.js';

export function nextKeyHtml(ch, kb = 'qwerty') {
  const key = charKey(ch, kb);
  const name = ch === ' ' ? t('typ.keySpace') : ch === '\n' ? t('typ.keyEnter') : ch;
  const kbd = s => `<kbd class="typ-kbd" translate="no">${typEsc(s)}</kbd>`;
  const label = kbd(name);
  const line = key && key.then ? t('typ.nextKeyDead', { dead: kbd(key.dead), key: kbd(key.then) }) : t(key && key.alt ? 'typ.nextKeyAlt' : key && key.shift ? 'typ.nextKeyShift' : 'typ.nextKey', { key: label });
  return `${line}${key ? ` <span class="typ-finger">${t(`typ.finger.${key.finger}`)}</span>` : ''}`;
}
