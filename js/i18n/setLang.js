// Sets the UI language (and optional country) for the page being shown. Returns true when
// it changed, so the caller knows to re-render nav, footer and consent banner. The
// dictionary must already be loaded (await loadLang(lang) first); until it is, t() falls
// back to English key by key.
import { langState } from './langState.js';
import { localeTag } from './localeTag.js';

export function setLang(lang = 'en', country = '') {
  const next = String(lang || 'en').toLowerCase();
  const nextCountry = String(country || '').toUpperCase();
  const changed = next !== langState.lang || nextCountry !== langState.country;
  langState.lang = next;
  langState.country = nextCountry;
  if (changed && typeof document !== 'undefined') {
    document.documentElement.lang = localeTag(next, nextCountry);
  }
  return changed;
}
