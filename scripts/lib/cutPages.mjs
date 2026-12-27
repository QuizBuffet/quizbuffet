// Cuts paragraphs into typing pages of about `size` characters (never over `max`). A page ends on
// a sentence end where it can; paragraphs inside a page are joined by "\n". A sentence longer than
// `max` is cut at a space.
function sentences(p) {
  return p.match(/.+?(?:[.!?]["')\]]*(?=\s|$)|$)\s*/g).map(s => s.trim()).filter(Boolean);
}

function pieces(s, max) {
  const out = [];
  while (s.length > max) {
    let at = s.lastIndexOf(', ', max);
    if (at < max / 2) at = s.lastIndexOf(' ', max); else at += 1;
    out.push(s.slice(0, at).trim());
    s = s.slice(at).trim();
  }
  out.push(s);
  return out;
}

export function cutPages(paras, size, max) {
  const pages = [];
  let cur = '';
  for (const p of paras) {
    let first = true;
    for (const sent of sentences(p).flatMap(s => pieces(s, max))) {
      const sep = cur ? (first ? '\n' : ' ') : '';
      if (cur && (cur.length + sep.length + sent.length > max || cur.length >= size)) {
        pages.push(cur);
        cur = sent;
      } else cur += sep + sent;
      first = false;
    }
  }
  if (cur) pages.push(cur);
  return pages;
}
