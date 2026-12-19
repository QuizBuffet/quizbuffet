// The copy-paste code for a test's embed: an iframe of /embed/<slug>/ and, outside it, a plain
// text link to the test page (the link that counts for the embedding site's visitors and for
// search engines). Strings are in the chosen embed language. Returns { code, src }.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));

export function embedCode(cert, n, lang, ownLang, strings) {
  const s = { ...strings.en, ...strings[lang] };
  const q = new URLSearchParams();
  if (n === 10) q.set('n', '10');
  if (lang !== ownLang) q.set('lang', lang);
  const src = `https://quizbuffet.com/embed/${cert.slug}/${q.toString() ? `?${q}` : ''}`;
  const link = `<a href="https://quizbuffet.com/${cert.slug}/">${esc(fill(s.backlinkText, { name: cert.name }))}</a>`;
  const code = `<iframe src="${esc(src)}" title="${esc(fill(s.iframeTitle, { name: cert.name }))}" width="100%" height="520" style="max-width:520px;border:1px solid #ccc;border-radius:8px" loading="lazy"></iframe>\n`
    + `<p>${fill(s.backlinkFrom, { link })}</p>`;
  return { code, src };
}
