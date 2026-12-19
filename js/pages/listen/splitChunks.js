// Splits text into sentence-sized pieces for speechSynthesis. Chrome stops a single utterance
// after about 15 seconds, so no piece is longer than MAX characters: a long sentence is cut at
// commas, semicolons or colons first, and only a clause that is still too long at word
// boundaries. A full stop followed by a lowercase word (e.g., i.e.) does not end a sentence.
const MAX = 180;

function pack(parts, out) {
  let cur = '';
  for (const part of parts) {
    if (cur && (cur + ' ' + part).length > MAX) { out.push(cur); cur = ''; }
    if (part.length > MAX) { pack(part.split(/\s+/), out); continue; }
    cur = cur ? `${cur} ${part}` : part;
  }
  if (cur) out.push(cur);
}

export function splitChunks(text) {
  const out = [];
  for (const s of String(text || '').split(/(?<=[.!?])\s+(?=[\p{Lu}\p{N}"'(¿¡])/u)) {
    const one = s.trim();
    if (!one) continue;
    if (one.length <= MAX) out.push(one);
    else pack(one.split(/(?<=[,;:])\s+/), out);
  }
  return out;
}
