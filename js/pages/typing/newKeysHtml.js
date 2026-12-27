// The "New keys" row over a keys lesson: one chip per new key, its cap tinted with the colour
// of the finger that types it on this layout (typ-f-p, r, m, i, as on the keyboard guide) and
// that finger's name. Empty for a lesson that teaches no new keys.
import { t } from '../../i18n/t.js';
import { typEsc } from './typEsc.js';
import { charKey } from './charKey.js';

export function newKeysHtml(lesson, kb = 'qwerty') {
  if (!lesson || !lesson.keys) return '';
  const chip = ch => {
    const key = charKey(ch, kb);
    return `<li class="typ-nk"><kbd class="typ-nk-cap${key ? ` typ-f-${key.finger[1]}` : ''}" translate="no">${typEsc(ch.toUpperCase())}</kbd>${key ? `<span class="typ-nk-f">${t(`typ.finger.${key.finger}`)}</span>` : ''}</li>`;
  };
  return `<div class="typ-nks">
        <p class="typ-nks-l" id="typ-nks-l">${t('typ.newKeys')}</p>
        <ul class="typ-nks-list" aria-labelledby="typ-nks-l">${[...lesson.keys].map(chip).join('')}</ul>
      </div>`;
}
