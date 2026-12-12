// Guards the translations in js/i18n. English (en.js) is the reference; every other
// dictionary file there is one language. The check fails, naming language and key, when:
//   (a) a key is in en.js but not in a language file, or the reverse;
//   (b) template variables or plural forms differ from English;
//   (c) the English value changed after the translation was made (its hash no longer
//       matches data/i18n-lock.json), so the translation has to be revisited;
//   (d) a value contains an em or en dash (as a character or an HTML entity);
//   plus: an empty value, or a French value that breaks French spacing before : ; ! ?
//
// The check never writes. After updating a language's translations, record them with:
//   node scripts/check-i18n.mjs --accept fr              (every key of that language)
//   node scripts/check-i18n.mjs --accept fr:key1,key2    (only those keys)
// --strict also runs the string-literal scan of the browser code (see findUnroutedStrings).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const DICT_DIR = path.join(ROOT, 'js', 'i18n');
const LOCK_PATH = path.join(ROOT, 'data', 'i18n-lock.json');
const SCAN_ROOTS = ['js/pages', 'js/components', 'js/app.js'];
const DASH = /[–—]|&(?:mdash|ndash|#8212|#8211|#x2014|#x2013);/i;

// Every file in js/i18n whose default export is a plain object is a dictionary, named by
// its file name (fr.js is 'fr'). Adding a language is adding one file.
async function loadDictionaries() {
  const dicts = {};
  for (const file of fs.readdirSync(DICT_DIR).filter(f => f.endsWith('.js')).sort()) {
    const mod = await import(pathToFileURL(path.join(DICT_DIR, file)).href);
    const d = mod.default;
    if (d && typeof d === 'object' && !Array.isArray(d)) dicts[file.replace(/\.js$/, '')] = d;
  }
  return dicts;
}

const forms = entry => (typeof entry === 'string' ? { other: entry } : entry || {});
const varsOf = text => [...new Set([...String(text).matchAll(/\{(\w+)\}/g)].map(m => m[1]))].sort().join(',');
const hashOf = entry => crypto.createHash('sha256').update(JSON.stringify(entry)).digest('hex').slice(0, 12);

// Plural categories a language must supply: every one Intl picks for 0 to 200, and 'other'.
function requiredForms(lang) {
  const rules = new Intl.PluralRules(lang);
  const need = new Set(['other']);
  for (let n = 0; n <= 200; n++) need.add(rules.select(n));
  return need;
}

// French spacing: a narrow no-break space (U+202F) before : ; ! ? once markup, entities
// and {variables} are set aside. Other languages have no rule here.
function typographyIssue(lang, text) {
  if (lang !== 'fr') return '';
  const plain = text.replace(/<[^>]*>/g, '').replace(/&[a-z#0-9]+;/gi, '').replace(/\{\w+\}/g, 'x');
  const bad = plain.match(/[^ ][:;!?]/);
  return bad ? `needs a narrow no-break space before "${bad[0].slice(-1)}"` : '';
}

function checkEntry(lang, key, entry, enEntry) {
  const out = [];
  const isPlural = e => typeof e === 'object' && e !== null;
  if (typeof entry !== 'string' && !isPlural(entry)) return ['value must be a string or a plural object'];
  if (enEntry !== undefined && isPlural(entry) !== isPlural(enEntry)) {
    out.push(isPlural(enEntry) ? 'English is a plural entry, this one is not' : 'English is a plain string, this one is a plural entry');
  }
  if (isPlural(entry)) {
    const allowed = new Intl.PluralRules(lang).resolvedOptions().pluralCategories;
    for (const f of Object.keys(entry)) if (!allowed.includes(f)) out.push(`plural form "${f}" does not exist in ${lang}`);
    for (const f of requiredForms(lang)) if (!(f in entry)) out.push(`plural form "${f}" is missing`);
  }
  const want = enEntry === undefined ? null : varsOf(Object.values(forms(enEntry)).join(' '));
  for (const [f, text] of Object.entries(forms(entry))) {
    const where = isPlural(entry) ? ` (form "${f}")` : '';
    if (typeof text !== 'string' || !text.trim()) { out.push(`empty value${where}`); continue; }
    if (want !== null && varsOf(text) !== want) out.push(`variables {${varsOf(text)}} differ from English {${want}}${where}`);
    if (DASH.test(text)) out.push(`contains an em or en dash${where}`);
    const typo = typographyIssue(lang, text);
    if (typo) out.push(`${typo}${where}`);
  }
  return out;
}

function readLock() {
  return fs.existsSync(LOCK_PATH) ? JSON.parse(fs.readFileSync(LOCK_PATH, 'utf8')) : {};
}

// --accept: record the English values a language's translations were made from.
function accept(spec, dicts) {
  const [lang, list] = spec.split(':');
  if (!dicts[lang] || lang === 'en') {
    console.error(`--accept: "${lang}" is not a translated language in js/i18n`);
    process.exit(1);
  }
  const lock = readLock();
  const keys = list ? list.split(',').map(k => k.trim()).filter(Boolean) : Object.keys(dicts.en);
  const next = list ? { ...(lock[lang] || {}) } : {};
  for (const key of keys) {
    if (!(key in dicts.en) || !(key in dicts[lang])) {
      console.error(`--accept: "${key}" must exist in both en.js and ${lang}.js`);
      process.exit(1);
    }
    next[key] = hashOf(dicts.en[key]);
  }
  lock[lang] = Object.fromEntries(Object.keys(next).sort().map(k => [k, next[k]]));
  const sorted = Object.fromEntries(Object.keys(lock).sort().map(l => [l, lock[l]]));
  fs.writeFileSync(LOCK_PATH, JSON.stringify(sorted, null, 2) + '\n');
  console.log(`accepted ${keys.length} key(s) for ${lang} in data/i18n-lock.json`);
}

// Hook for --strict: report user-visible string literals in the browser code that are
// not routed through t(). The literal scan is not written yet, so this returns no
// findings; it only resolves the files a scan covers. See docs/I18N.md.
function findUnroutedStrings() {
  const files = [];
  const walk = p => {
    const abs = path.join(ROOT, p);
    if (!fs.existsSync(abs)) return;
    if (fs.statSync(abs).isDirectory()) fs.readdirSync(abs).forEach(f => walk(path.join(p, f)));
    else if (p.endsWith('.js')) files.push(p);
  };
  SCAN_ROOTS.forEach(walk);
  return { files, findings: [] };
}

const dicts = await loadDictionaries();
if (!dicts.en) { console.error('js/i18n/en.js is missing'); process.exit(1); }

const args = process.argv.slice(2);
const acceptAt = args.indexOf('--accept');
if (acceptAt !== -1) {
  if (!args[acceptAt + 1]) { console.error('--accept needs a language, for example: --accept fr'); process.exit(1); }
  accept(args[acceptAt + 1], dicts);
}

const lock = readLock();
const problems = [];
const add = (lang, key, msg) => problems.push(`${lang}\t${key}\t${msg}`);

for (const [key, entry] of Object.entries(dicts.en)) {
  checkEntry('en', key, entry, undefined).forEach(m => add('en', key, m));
}
const langs = Object.keys(dicts).filter(l => l !== 'en');
for (const lang of langs) {
  const d = dicts[lang];
  const locked = lock[lang] || {};
  for (const key of Object.keys(dicts.en)) {
    if (!(key in d)) { add(lang, key, 'missing (the key exists in en.js)'); continue; }
    checkEntry(lang, key, d[key], dicts.en[key]).forEach(m => add(lang, key, m));
    if (!(key in locked)) add(lang, key, `not in data/i18n-lock.json (review the translation, then --accept ${lang}:${key})`);
    else if (locked[key] !== hashOf(dicts.en[key])) add(lang, key, `English changed since this was translated (update the translation, then --accept ${lang}:${key})`);
  }
  for (const key of Object.keys(d)) if (!(key in dicts.en)) add(lang, key, 'not in en.js (remove it or add the English)');
  for (const key of Object.keys(locked)) if (!(key in dicts.en)) add(lang, key, `stale lock entry, the key is gone from en.js (--accept ${lang})`);
}
for (const lang of Object.keys(lock)) if (!dicts[lang]) add(lang, '*', 'data/i18n-lock.json names a language with no file in js/i18n');

if (args.includes('--strict')) {
  const scan = findUnroutedStrings();
  scan.findings.forEach(f => add('en', f.file, f.message));
  console.log(`strict: ${scan.files.length} browser files in scope, string-literal scan not active yet (0 findings)`);
}

const count = Object.keys(dicts.en).length;
if (problems.length) {
  console.error(`check-i18n: ${problems.length} problem(s)\nlang\tkey\tproblem`);
  problems.forEach(p => console.error(p));
  process.exit(1);
}
console.log(`check-i18n: OK. ${count} keys, languages: en${langs.map(l => `, ${l}`).join('')}. Lock matches for ${langs.length} translated language(s).`);
