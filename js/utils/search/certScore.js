// How well one cert matches a search (0 = not at all). Forgives spacing, "+"/"plus", dashes and
// small typos: "a plus", "aplus", "a+" find A+; "secplus" finds Security+ by its alias; "syo-701"
// finds SY0-701. Tiers: whole query equals a name, code or alias (100); it starts one at a word
// (80, 85 at the start); every word of the query matches a word of the cert (up to 60: exact,
// then start of a word, then inside a word); a typo match (fuzzy: true) ranks lowest.
import { searchTokens } from './searchTokens.js';
import { certSearchIndex } from './certSearchIndex.js';
import { editDistance } from './editDistance.js';

const STOP = new Set(['the', 'of', 'and', 'for', 'exam', 'exams', 'test', 'tests', 'practice', 'certification', 'certificate', 'cert', 'quiz', 'free', 'questions']);

function tokenKind(q, tokens) {
  let best = 0, fuzzy = false;
  for (const [t, w] of tokens) {
    let k = 0, f = false;
    if (t === q) k = 3;
    else if (q.length >= 2 && t.startsWith(q)) k = 2;
    else if (q.length >= 4 && t.includes(q)) k = 1;
    else if (q.length >= 4) {
      const max = q.length >= 7 ? 2 : 1;
      if (editDistance(q, t, max) <= max || (q.length >= 5 && t.length > q.length && editDistance(q, t.slice(0, q.length), 1) <= 1)) { k = 0.5; f = true; }
    }
    if (k * w > best) { best = k * w; fuzzy = f; }
  }
  return { score: best, fuzzy };
}

export function certScore(cert, query) {
  const qt = searchTokens(query);
  if (!qt.length) return { score: 0 };
  const ix = certSearchIndex(cert);
  const whole = qt.join('');
  if (ix.exact.has(whole)) return { score: 100 };
  if (whole.length >= 2) {
    for (const e of ix.exact) if (e.startsWith(whole)) return { score: 85 };
    for (const tail of ix.tails) if (tail.startsWith(whole)) return { score: 80 };
  }
  let sum = 0, n = 0, fuzzy = false, miss = false;
  for (const q of qt) {
    const m = tokenKind(q, ix.tokens);
    if (m.score) { sum += m.score; n++; fuzzy = fuzzy || m.fuzzy; }
    else if (!STOP.has(q)) { miss = true; break; }
  }
  if (!miss && n) return { score: 30 + 10 * (sum / n), fuzzy };
  // One run-together code or alias with a typo ("syo701" for sy0701), 5+ characters only.
  if (whole.length >= 5) for (const e of ix.exact) if (editDistance(whole, e, 1) <= 1) return { score: 30, fuzzy: true };
  return { score: 0 };
}
