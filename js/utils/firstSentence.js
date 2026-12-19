// First sentence of a text (the Sudden Death Hint shows it from the correct explanation).
export function firstSentence(text) {
  const s = String(text || '').trim();
  const m = s.match(/^[\s\S]*?[.!?](?=\s+[^a-z\s]|\s*$)/);
  return m ? m[0] : s;
}
