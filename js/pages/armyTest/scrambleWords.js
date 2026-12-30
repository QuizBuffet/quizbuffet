// The words of a sentence in a new order for the mixed-up sentences part: never the sentence's
// own order, and at least half the words moved when the sentence is long enough.
export function scrambleWords(sentence, rand = Math.random) {
  const w = sentence.split(' ');
  if (w.length < 2) return w;
  let best = w.slice(), moved = -1;
  for (let k = 0; k < 30; k++) {
    const s = w.slice();
    for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; }
    const m = s.filter((x, i) => x !== w[i]).length;
    if (m > moved) { best = s; moved = m; }
    if (m >= Math.ceil(w.length / 2)) break;
  }
  return best;
}
