// Makes the drill text for lesson number `i`, new every time. A keys lesson opens with its two
// new keys alone, then mixes words the known keys can spell (ones with a new key first) with
// short groups of known keys. Reviews use words only; the skill lessons add capitals, numbers
// or punctuation to words; the last one uses whole sentences. `kb` is the keyboard layout (its
// lesson list), `rand` a 0..1 source.
import { TYPING } from '../../data/typing.js';
import { TYPING_WORDS, TYPING_SENTENCES } from '../../data/typingWords.js';
import { lessonKnown } from './lessonKnown.js';
import { lessonsFor } from './lessonsFor.js';

const pick = (list, rand) => list[Math.floor(rand() * list.length)];
const cap = w => w[0].toUpperCase() + w.slice(1);
const MARKS = [',', '.', '?', '!', ';', ':'];

function keysDrill(lesson, known, rand) {
  const [a, b] = lesson.keys;
  const spell = TYPING_WORDS.filter(w => w.length > 1 && [...w].every(c => known.includes(c)));
  const fresh = spell.filter(w => w.includes(a) || w.includes(b));
  const out = [a + a + a, b + b + b, a + b, b + a, a + a + b, b + b + a];
  const group = () => {
    let g = '';
    for (let n = 2 + Math.floor(rand() * 3); n > 0; n--) g += rand() < 0.5 ? pick(lesson.keys, rand) : pick(known, rand);
    return g;
  };
  while (out.join(' ').length < TYPING.LESSON_CHARS) {
    const r = rand();
    out.push(r < 0.45 && fresh.length ? pick(fresh, rand) : r < 0.65 && spell.length ? pick(spell, rand) : group());
  }
  return out;
}

function wordsDrill(known, rand, change) {
  const letters = known.replace(/[^a-z]/g, '');
  const spell = TYPING_WORDS.filter(w => [...w].every(c => letters.includes(c)));
  const out = [];
  while (out.join(' ').length < TYPING.LESSON_CHARS) out.push(change(pick(spell, rand)));
  return out;
}

export function makeLesson(i, kb = 'qwerty', rand = Math.random) {
  const lesson = lessonsFor(kb)[i];
  const known = lessonKnown(i, kb);
  if (lesson.kind === 'sentences') {
    const out = [];
    while (out.join(' ').length < TYPING.LESSON_CHARS) {
      const s = pick(TYPING_SENTENCES, rand);
      if (!out.includes(s)) out.push(s);
    }
    return out.join(' ');
  }
  if (lesson.kind === 'keys') return keysDrill(lesson, known, rand).join(' ');
  const change = {
    words: w => w,
    caps: w => (rand() < 0.6 ? cap(w) : w),
    numbers: w => (rand() < 0.45 ? String(Math.floor(rand() * 10 ** (1 + Math.floor(rand() * 4)))) : w),
    punct: w => { const r = rand(); return r < 0.4 ? w + pick(MARKS, rand) : r < 0.55 ? `"${w}"` : r < 0.7 ? `${w}'s` : r < 0.8 ? `${w}-${w}` : w; },
  }[lesson.kind];
  return wordsDrill(known, rand, change).join(' ');
}
