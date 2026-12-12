// Lazy loader: fetches js/i18n/<lang>.js the first time that language is needed, so a
// French dictionary is downloaded only when a French exam is opened. Resolves to false
// (and the site stays in English) when there is no such file.
import { langState } from './langState.js';

export async function loadLang(lang = 'en') {
  const code = String(lang || 'en').toLowerCase();
  if (langState.dicts[code]) return true;
  if (!/^[a-z]{2,3}$/.test(code)) return false;
  try {
    langState.dicts[code] = (await import(`./${code}.js`)).default;
    return true;
  } catch (_) {
    return false;
  }
}
