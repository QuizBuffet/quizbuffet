// The name of a shape: a state's English name (ids of two letters), or a country's name in the page
// language from the browser (Intl.DisplayNames on its ISO code), with the English name from the data
// as the fallback.
import { langState } from '../../i18n/langState.js';

const names = new Map();
export function placeName(data, id) {
  if (id.length === 2) return data.us?.shapes.find(s => s.id === id)?.n || id;
  const c = data.world?.countries[id];
  if (!c) return id;
  const lang = langState.lang;
  if (lang === 'en') return c.n;
  if (!names.has(lang)) {
    try { names.set(lang, new Intl.DisplayNames([lang], { type: 'region', fallback: 'none' })); } catch { names.set(lang, null); }
  }
  try { return names.get(lang)?.of(c.iso) || c.n; } catch { return c.n; }
}
