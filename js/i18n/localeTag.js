// BCP 47 locale for a language and an optional ISO 3166 alpha-2 country:
// ('fr', 'CD') gives 'fr-CD', ('fr') gives 'fr'.
export function localeTag(lang = 'en', country = '') {
  const l = String(lang || 'en').toLowerCase();
  const c = String(country || '').toUpperCase();
  return c ? `${l}-${c}` : l;
}
