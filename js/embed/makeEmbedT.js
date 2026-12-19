// Returns T(key, vars) for the embed page: the embed.* string in that language (English when a
// key is missing) with {named} variables filled in. Values are HTML-escaped by the caller.
export function makeEmbedT(strings, lang) {
  const own = strings[lang] || {};
  const en = strings.en || {};
  return (key, vars = {}) => String(own[key] ?? en[key] ?? key)
    .replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
