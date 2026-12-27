// Result screen block "Your slowest keys on this page": a key cap per character, tinted by the
// finger that types it on the keyboard layout `kb`, and the button that opens a drill on them.
// Nothing when the list is empty.
import { t } from '../../i18n/t.js';
import { typEsc } from './typEsc.js';
import { charKey } from './charKey.js';

export function slowKeysHtml(keys, kb) {
  if (!keys || !keys.length) return '';
  const caps = keys.map(ch => {
    const key = charKey(ch, kb);
    const f = key && 'prmi'.includes(key.finger[1]) ? ` typ-f-${key.finger[1]}` : '';
    return `<li class="typ-cap${f}" translate="no">${typEsc(ch.toUpperCase())}</li>`;
  }).join('');
  return `<div class="typ-slow">
      <p class="typ-slow-t">${t('typ.slowTitle')}</p>
      <ul class="typ-caps">${caps}</ul>
      <button type="button" class="typ-btn2" data-act="drill">${t('typ.slowDrill')}</button>
    </div>`;
}
