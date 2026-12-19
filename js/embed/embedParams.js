// Embed options from the iframe URL: n (5 or 10 questions, default 5) and lang (a language the
// embed has strings for, else the test's own language, else English).
export function embedParams(search, ownLang, langs) {
  const p = new URLSearchParams(search);
  const n = p.get('n') === '10' ? 10 : 5;
  const want = String(p.get('lang') || '').toLowerCase();
  const lang = langs.includes(want) ? want : (langs.includes(ownLang) ? ownLang : 'en');
  return { n, lang };
}
