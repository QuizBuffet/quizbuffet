// Open Graph locale (language_TERRITORY) for a cert: fr + CD gives 'fr_CD'.
// English with no country stays 'en_US', the value the site had before i18n.
export function ogLocale(lang = 'en', country = '') {
  const l = String(lang || 'en').toLowerCase();
  const c = String(country || '').toUpperCase() || (l === 'en' ? 'US' : l.toUpperCase());
  return `${l}_${c}`;
}
