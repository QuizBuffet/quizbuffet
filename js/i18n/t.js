// Translate: t('quiz.remaining', { name, count }) returns the whole sentence for the
// current language with {named} variables filled in. An entry written as { one, other }
// is a plural: the form is chosen by Intl.PluralRules(lang) on vars.count. A key missing
// from the language falls back to English, then to the key itself. Pass lang to translate
// for a language other than the current one (the build does, one cert at a time).
import { langState } from './langState.js';

const rules = new Map();

export function t(key, vars = {}, lang = langState.lang) {
  const { dicts } = langState;
  const used = dicts[lang] && key in dicts[lang] ? lang : 'en';
  let entry = dicts[used][key];
  if (entry === undefined) return key;
  if (typeof entry === 'object') {
    if (!rules.has(used)) rules.set(used, new Intl.PluralRules(used));
    entry = entry[rules.get(used).select(Number(vars.count))] ?? entry.other;
  }
  return entry.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m));
}
