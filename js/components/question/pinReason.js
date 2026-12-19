// Why a question's choices must keep their written order in practice (owner plan #10), or ''
// when they may be shuffled. Pure: scripts/check-shuffle-pins.mjs reports the same reasons.
// - flag: the question carries noShuffle: true.
// - combo: a choice points at other choices ("All of the above", "Both A and B", "Neither",
//   French and Spanish too), so moving it would change its meaning.
// - letter: the stem or an explanation names a choice by letter ("option C", "(B)",
//   "B is correct", "C and D"), and those letters would no longer match the screen.
const COMBO = new RegExp([
  '\\b(?:all|none|any|both|neither|either) of (?:the )?(?:above|these|those|the options|the choices|the answers)\\b',
  '\\b(?:all|none) the above\\b', '\\b(?:both|neither|either) [a-d] (?:and|nor|or) [a-d]\\b',
  '^\\s*(?:answers? )?[a-d] (?:and|or|&) [a-d]\\b', '^\\s*(?:neither|both|all|none)\\s*(?:[,.;:]|$)',
  '\\b(?:toutes|aucune|chacune) (?:les|des) (?:r[ée]ponses|propositions|options|affirmations|pr[ée]c[ée]dentes)\\b',
  '\\b(?:todas|ninguna|cualquiera) (?:las|de las) (?:anteriores|respuestas|opciones|afirmaciones)\\b',
  '\\bci-dessus\\b', '\\b(?:las|los) anteriores\\b', '\\b(?:les )?deux r[ée]ponses\\b',
].join('|'), 'i');
const WORD = '(?:options?|choices?|answers?|letters?|r[ée]ponses?|choix|propositions?|opci[oó]n(?:es)?|respuestas?|inciso)';
const LETTER = new RegExp([
  `\\b${WORD}\\s*\\(?[A-D]\\)?(?![\\w'])`, `\\b${WORD}\\s*\\([a-d]\\)`,
  '\\([A-D]\\)', '(?:^|[\\s(])[A-D]\\)\\s',
  '(?<![\\w-])[A-D]\\s+(?:is|are|was|would be|est|es)\\s+(?:correct|incorrect|wrong|right|the (?:best|correct)|la bonne|la (?:mejor|correcta)|correcta|incorrecta|juste|faux|fausse)\\b',
  '(?<![\\w-])[A-D]\\s*(?:,\\s*[A-D]\\s*)*(?:and|or|&|et|ou|y|o)\\s+[A-D](?![\\w\'-])',
].join('|'));

export function pinReason(q) {
  if (q.noShuffle) return 'flag';
  if ((q.answers || []).some(a => COMBO.test(String(a.text || '')))) return 'combo';
  const texts = [q.text, ...Object.values(q.explanations || {})];
  if (texts.some(s => LETTER.test(String(s || '')))) return 'letter';
  return '';
}
