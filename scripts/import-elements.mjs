// Run by hand (not part of build:seo), see "Periodic table" in CLAUDE.md:
//   node scripts/import-elements.mjs <PubChem periodic table CSV> <CIAAW abridged atomic weights page .htm>
// PubChem: https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV (NIH, public domain).
// CIAAW: https://www.ciaaw.org/abridged-atomic-weights.htm (Standard Atomic Weights 2024; single
// values are facts, only the numbers are kept). Writes the committed copies
// data/periodic-table/pubchem-periodictable.csv and data/periodic-table/ciaaw-abridged-2024.json,
// then js/data/elements.js. Every element's name and symbol must match in both sources (CIAAW's
// British spellings aside), and every CIAAW weight must agree with PubChem's within CIAAW's
// uncertainty plus PubChem's rounding; the script throws otherwise.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [csvPath, htmPath] = process.argv.slice(2);
if (!csvPath || !htmPath) throw new Error('usage: node scripts/import-elements.mjs <pubchem.csv> <ciaaw.htm>');

function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; continue; }
    if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.length > 1);
}

const decode = s => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&plusmn;/g, '±').replace(/&mdash;/g, '\u2014').replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).trim();

const csvText = fs.readFileSync(csvPath, 'utf8');
const [head, ...body] = parseCsv(csvText);
const col = name => { const i = head.indexOf(name); if (i < 0) throw new Error(`PubChem CSV: no ${name} column`); return i; };
const C = Object.fromEntries(['AtomicNumber', 'Symbol', 'Name', 'AtomicWeight', 'StandardState', 'GroupBlock', 'YearDiscovered'].map(n => [n, col(n)]));
if (body.length !== 118) throw new Error(`PubChem CSV: ${body.length} rows, expected 118`);

const htm = fs.readFileSync(htmPath, 'utf8');
const ciaaw = [];
for (const tr of htm.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []) {
  const cells = (tr.match(/<td[^>]*>[\s\S]*?<\/td>/g) || []).map(decode);
  if (cells.length < 4 || !/^\d+$/.test(cells[0])) continue;
  const m = cells[3].match(/^(\d+\.\d+)\s*±\s*(\d+\.\d+)$/);
  if (!m && cells[3] !== '\u2014') throw new Error(`CIAAW ${cells[0]}: cannot read "${cells[3]}"`);
  ciaaw.push([Number(cells[0]), cells[1], cells[2], m ? m[1] : null, m ? m[2] : null]);
}
if (ciaaw.length !== 118) throw new Error(`CIAAW page: ${ciaaw.length} elements, expected 118`);

const SPELL = { aluminium: 'aluminum', caesium: 'cesium' };
const STATES = { Solid: 'solid', Liquid: 'liquid', Gas: 'gas', 'Expected to be a Solid': 'solid', 'Expected to be a Gas': 'gas' };
const slug = s => s.toLowerCase().replace(/[^a-z]+/g, '-');
const out = body.map((r, i) => {
  const z = Number(r[C.AtomicNumber]);
  const sym = r[C.Symbol], name = r[C.Name];
  if (z !== i + 1 || !/^[A-Z][a-z]?$/.test(sym) || !/^[A-Z][a-z]+$/.test(name)) throw new Error(`PubChem row ${i + 1}: bad number, symbol or name`);
  const [cz, csym, cname, cw, cu] = ciaaw[i];
  if (cz !== z || csym !== sym || (SPELL[cname] || cname) !== name.toLowerCase()) throw new Error(`${z}: PubChem ${sym} ${name} vs CIAAW ${csym} ${cname}`);
  const pw = Number(r[C.AtomicWeight]);
  const st = STATES[r[C.StandardState]];
  if (!st) throw new Error(`${z}: unknown state ${r[C.StandardState]}`);
  const yr = r[C.YearDiscovered];
  if (!/^(Ancient|\d{4})$/.test(yr)) throw new Error(`${z}: year ${yr}`);
  const el = { z, s: sym, n: name, st, c: slug(r[C.GroupBlock]), y: yr === 'Ancient' ? 0 : Number(yr) };
  if (cw) {
    const diff = Math.abs(Number(cw) - pw);
    const dec = (r[C.AtomicWeight].split('.')[1] || '').length;
    const tol = Number(cu) + 0.5 * 10 ** -dec + 1e-9;
    if (diff > tol) throw new Error(`${z} ${sym}: CIAAW ${cw} vs PubChem ${pw}`);
    if (diff > 1e-9) console.log(`  ${z} ${sym}: CIAAW ${cw} (PubChem ${r[C.AtomicWeight]})`);
    el.w = cw;
  } else {
    el.m = Math.round(pw);
    if (Math.abs(pw - el.m) > 0.3) throw new Error(`${z}: isotope mass ${pw} far from a whole number`);
  }
  return el;
});

fs.mkdirSync(path.join(ROOT, 'data/periodic-table'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'data/periodic-table/pubchem-periodictable.csv'), csvText);
fs.writeFileSync(path.join(ROOT, 'data/periodic-table/ciaaw-abridged-2024.json'), JSON.stringify(ciaaw.map(([z, s, , w, u]) => [z, s, w, u])));
const lines = out.map(e => `  ${JSON.stringify(e)},`).join('\n');
fs.writeFileSync(path.join(ROOT, 'js/data/elements.js'), `// GENERATED by scripts/import-elements.mjs (run by hand; do not edit). The 118 elements:
// z atomic number, s symbol, n name (PubChem, US spelling), st state at room temperature (PubChem;
// 104 to 118 are predictions, see PT.PREDICTED_FROM), c category (PubChem GroupBlock), y year
// usually credited for the discovery (PubChem; 0 = known since ancient times), w abridged standard
// atomic weight (IUPAC CIAAW, Standard Atomic Weights 2024) as printed, or m when there is no
// standard atomic weight: the mass number of the isotope PubChem gives. Group, period and block
// are computed from z (js/pages/periodicTable/layoutOf.js). Sources downloaded 2026-12-30.
export const ELEMENTS = [
${lines}
];
`);
console.log(`elements.js: ${out.length} elements, ${out.filter(e => e.w).length} with a standard atomic weight`);
