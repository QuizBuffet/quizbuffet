// The question line for a question: which sound or word a form is, which drawing is an item, or
// what to write.
import { t } from '../../i18n/t.js';
import { itemInfo } from './itemInfo.js';
import { itemName } from './itemName.js';

export function promptText(q) {
  const brief = itemInfo(q.item).type === 'brief';
  if (q.k === 'read') return t(brief ? 'sh.qWord' : 'sh.qSound');
  if (q.k === 'pick') return t('sh.qPick', { name: itemName(q.item) });
  return t(brief ? 'sh.qWriteWord' : 'sh.qWrite', { name: itemName(q.item) });
}
