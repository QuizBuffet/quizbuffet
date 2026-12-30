// What the player reads for an item: the letter (K, Ch), the vowel sign with the book's example
// word ("ā as in gate"), or the word-sign's word(s) ("go, good"). Words are English, as taught.
import { t } from '../../i18n/t.js';
import { SH } from '../../data/shorthand.js';
import { itemInfo } from './itemInfo.js';

export function itemName(id) {
  const it = itemInfo(id);
  if (it.type === 'vowel') return t('sh.asIn', { sign: it.vowel.sign, word: it.vowel.word });
  if (it.type === 'brief') return it.brief.words;
  return SH.STROKES[id].name;
}
