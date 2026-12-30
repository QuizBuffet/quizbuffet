// The one-line description of an item's form (sh.look.<look>, or sh.vlook.<vowel> for a vowel
// circle with its mark).
import { t } from '../../i18n/t.js';
import { SH } from '../../data/shorthand.js';
import { itemInfo } from './itemInfo.js';

export function itemLook(id) {
  const it = itemInfo(id);
  if (it.type === 'vowel') return t(`sh.vlook.${id.slice(2)}`);
  return t(`sh.look.${SH.STROKES[it.form].look}`);
}
