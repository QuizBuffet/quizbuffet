// A cursive item's title: "Principle 2: Right curve" or "Letter n".
import { t } from '../../i18n/t.js';

export function itemName(id) {
  if (/^p\d$/.test(id)) return t('dr.pTitle', { n: id[1], name: t(`dr.principle.${id[1]}`) });
  return t('dr.letter', { l: id });
}
