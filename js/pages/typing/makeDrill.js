// Makes a practice text of about TYPING.LESSON_CHARS characters for a few keys (the slowest
// keys of a page): each key alone first, then short groups of those keys mixed with common
// words that hold at least one of them. Only the given keys and letters the keyboard layout
// `kb` can type are used; a key that is not a plain letter gets groups only. `rand` is a 0..1 source.
import { TYPING } from '../../data/typing.js';
import { TYPING_WORDS } from '../../data/typingWords.js';
import { charKey } from './charKey.js';

const pick = (list, rand) => list[Math.floor(rand() * list.length)];

export function makeDrill(keys, kb = 'qwerty', rand = Math.random) {
  const use = [...new Set(keys)].filter(k => k !== ' ' && k !== '\n' && charKey(k, kb));
  if (!use.length) return '';
  const words = TYPING_WORDS.filter(w => w.length > 1 && use.some(k => w.includes(k)) && [...w].every(c => charKey(c, kb)));
  const out = use.map(k => k + k + k);
  const group = () => {
    let g = '';
    for (let n = 2 + Math.floor(rand() * 3); n > 0; n--) g += pick(use, rand);
    return g;
  };
  while (out.join(' ').length < TYPING.LESSON_CHARS) out.push(words.length && rand() < 0.6 ? pick(words, rand) : group());
  return out.join(' ');
}
