// Locale of a cert from its optional metadata fields: lang (BCP 47 language, default 'en')
// and country (ISO 3166 alpha-2). No country means the bare language.
import { localeTag } from './localeTag.js';

export function certLocale(cert) {
  return localeTag(cert?.lang || 'en', cert?.country || '');
}
