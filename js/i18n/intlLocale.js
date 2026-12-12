// Locale handed to Intl number formatters. English with no country returns undefined,
// which means "the browser's own locale": that is what the site's bare toLocaleString()
// calls did before i18n, so English pages keep formatting numbers exactly as they did.
import { getLocale } from './getLocale.js';

export function intlLocale(locale = getLocale()) {
  return locale === 'en' ? undefined : locale;
}
