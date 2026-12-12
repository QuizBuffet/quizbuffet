// Shared language state for js/i18n (data only, no functions). English is always loaded;
// other dictionaries are added by loadLang() the first time a cert in that language opens.
import en from './en.js';

export const langState = { lang: 'en', country: '', dicts: { en } };
