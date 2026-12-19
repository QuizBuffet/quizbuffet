// The correct answer's explanation as a flashcard back shows it. Explanations are written for the
// quiz, where the four choices are on screen; a card shows none, so this drops what only makes
// sense next to them: a leading "Correct." (CORRECT:, Correcto.), the standalone sentence
// "This is the correct answer.", and choice letters ("(option C)" is removed, "Option A ..."
// about the right answer reads "This answer ...", a sentence about another lettered choice is
// dropped). Letters are left alone when the question itself names lettered options (a stem with
// "Option A: rent a booth...", or "(A) ..."): there they are the scenario's, not the choices'.
// The JSON is untouched.
const LEAD = /^(?:correct|correcto|correcta)\s*[.:!]\s+/i;
const DONE = /^(?:this|that|it) is (?:the )?(?:correct|right) (?:answer|choice|option)\.$/i;
const PAREN = /\s*\((?:[Oo]ption|[Cc]hoice|[Aa]nswer)\s+[A-D]\)/g;
const REF = /\b([Oo]ption|[Cc]hoice|[Aa]nswer)\s+([A-D])\b(?!\s*[:(\u2012-\u2015-])/;
// Capitalize after a stripped "Correct." only; never turn pH or mRNA into PH or MRNA.
const OWN = /\b(?:[Oo]ptions?|[Cc]hoices?)\s+\(?[A-D]\b|\([A-D]\)\s/;
const cap = s => (/^[a-z\u00e0-\u00fe](?![A-Z])/.test(s) ? s.charAt(0).toUpperCase() + s.slice(1) : s);

export function cardExplanation(q) {
  const { correct } = q;
  const raw = String(q.explanations?.[correct] || '').trim();
  const letters = !OWN.test([q.text, ...q.answers.map(a => a.text)].join(' '));
  const lead = LEAD.test(raw);
  const s = raw.replace(LEAD, '').replace(letters ? PAREN : /$^/, '');
  const parts = s.split(/(?<=[.!?])\s+(?=[A-Z])/);
  const kept = [];
  for (const p of parts) {
    if (DONE.test(p.trim())) continue;
    const m = letters && p.match(REF);
    if (!m) { kept.push(p); continue; }
    if (m[2].toLowerCase() !== String(correct).toLowerCase()) continue;
    const word = m.index === 0 ? 'This answer' : 'this answer';
    kept.push(p.slice(0, m.index) + word + p.slice(m.index + m[0].length));
  }
  const out = kept.join(' ').trim() || (parts.every(p => DONE.test(p.trim())) ? '' : s);
  return lead ? cap(out) : out;
}
