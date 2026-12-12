// Current UI locale: language plus the open cert's country when it has one ('fr-CD', 'en').
import { langState } from './langState.js';
import { localeTag } from './localeTag.js';

export function getLocale() {
  return localeTag(langState.lang, langState.country);
}
