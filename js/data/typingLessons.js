// The key lessons of the typing section, in order. kind 'keys' teaches the two keys in `keys`
// (every earlier lesson's keys stay in play); the other kinds are reviews and skills made by
// js/pages/typing/makeLesson.js. `name` is the i18n key typ.lesson.<name> for a lesson without keys.
export const TYPING_LESSONS = [
  { id: 'fj', kind: 'keys', keys: 'fj' },
  { id: 'dk', kind: 'keys', keys: 'dk' },
  { id: 'sl', kind: 'keys', keys: 'sl' },
  { id: 'a;', kind: 'keys', keys: 'a;' },
  { id: 'gh', kind: 'keys', keys: 'gh' },
  { id: 'home', kind: 'words', name: 'home' },
  { id: 'ei', kind: 'keys', keys: 'ei' },
  { id: 'ru', kind: 'keys', keys: 'ru' },
  { id: 'ty', kind: 'keys', keys: 'ty' },
  { id: 'wo', kind: 'keys', keys: 'wo' },
  { id: 'qp', kind: 'keys', keys: 'qp' },
  { id: 'top', kind: 'words', name: 'top' },
  { id: 'vm', kind: 'keys', keys: 'vm' },
  { id: 'c,', kind: 'keys', keys: 'c,' },
  { id: 'x.', kind: 'keys', keys: 'x.' },
  { id: 'z/', kind: 'keys', keys: 'z/' },
  { id: 'bn', kind: 'keys', keys: 'bn' },
  { id: 'letters', kind: 'words', name: 'letters' },
  { id: 'caps', kind: 'caps', name: 'caps' },
  { id: 'numbers', kind: 'numbers', name: 'numbers' },
  { id: 'punct', kind: 'punct', name: 'punct' },
  { id: 'sentences', kind: 'sentences', name: 'sentences' },
];
// On an AZERTY keyboard these keys lessons teach other keys (same finger places); the lesson's id
// becomes az-<keys> so its best result is kept apart (js/pages/typing/lessonsFor.js).
export const TYPING_AZERTY_KEYS = { 'a;': 'qm', wo: 'zo', qp: 'ap', vm: 'vn', 'x.': 'x;', 'z/': 'w:', bn: 'b!' };
