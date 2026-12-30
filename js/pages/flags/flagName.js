// A country's name in the page language: Intl.DisplayNames, except English, which uses the quiz's
// own short names (Intl says "Congo - Kinshasa", "St. Kitts & Nevis"); English when Intl has none.
import { WORLD_FLAGS } from '../../data/worldFlags.js';

const EN = Object.fromEntries(WORLD_FLAGS.map(([c, , n]) => [c, n]));
const cache = {};

export function flagName(code, lang = 'en') {
  if (lang === 'en' || typeof Intl === 'undefined' || !Intl.DisplayNames) return EN[code] || code;
  try {
    cache[lang] = cache[lang] || new Intl.DisplayNames([lang], { type: 'region', fallback: 'none' });
    return cache[lang].of(code.toUpperCase()) || EN[code] || code;
  } catch { return EN[code] || code; }
}
