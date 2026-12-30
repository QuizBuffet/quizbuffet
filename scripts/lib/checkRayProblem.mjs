// The one check every mental math problem must pass (the importer and build-mental-math.mjs):
// x is only whole numbers, + - * / and parentheses, gives a whole number of 0 or more, and every
// number in x is shown in the question (digits or a number word), so a misread digit can never
// give an answer the reader cannot see. No dash characters in the text. Returns '' or the reason.
import { evalExpr } from '../../js/pages/mentalMath/evalExpr.js';

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const PARTS = { half: 2, halves: 2, third: 3, thirds: 3, fourth: 4, fourths: 4, fifth: 5, fifths: 5, sixth: 6, sixths: 6, seventh: 7, sevenths: 7, eighth: 8, eighths: 8, ninth: 9, ninths: 9, tenth: 10, tenths: 10 };

function shown(q) {
  const out = new Set((q.match(/\d+/g) || []).map(Number));
  const words = q.toLowerCase().replace(/[^a-z\s-]/g, ' ').split(/\s+/);
  for (const w of words) {
    const [a, b] = w.split('-');
    if (ONES.includes(w)) out.add(ONES.indexOf(w));
    if (TENS.includes(a) && a) out.add(TENS.indexOf(a) * 10 + (b && ONES.includes(b) ? ONES.indexOf(b) : 0));
    if (PARTS[w]) out.add(PARTS[w]);
  }
  return out;
}

export function checkProblem(q, x) {
  if (!/^[\d+\-*/()\s]+$/.test(x)) return 'bad characters in x';
  const a = evalExpr(x);
  if (!Number.isInteger(a) || a < 0) return `answer ${a} is not a whole number`;
  const seen = shown(q);
  const missing = (x.match(/\d+/g) || []).map(Number).filter(n => !seen.has(n));
  if (missing.length) return `numbers not in the question: ${missing.join(', ')}`;
  if (/[\u2013\u2014]/.test(q)) return 'dash in the question';
  return '';
}
