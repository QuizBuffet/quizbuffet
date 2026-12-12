// Current UI language (BCP 47 language subtag, 'en' unless a non-English cert is open).
import { langState } from './langState.js';

export function getLang() {
  return langState.lang;
}
