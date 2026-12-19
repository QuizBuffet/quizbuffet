// Where dated changes live (scripts/lib/resolveDated.mjs) and which generated files show each scope:
// one scope per live cert (its source file; its cert page, how-to-book page and full/<slug>.js bundle)
// and data/versus.json (the /vs/ pages). Used by scripts/audit.mjs and scripts/dated-due.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { resolveDated, listDated, allStrings } from './resolveDated.mjs';

export async function loadDatedScopes(ROOT) {
  const dir = path.join(ROOT, 'js', 'data', 'certifications');
  const { order } = await import(pathToFileURL(path.join(dir, '_manifest.js')).href);
  const certs = await Promise.all(order.map(async s => (await import(pathToFileURL(path.join(dir, `${s}.js`)).href)).cert));
  const versus = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'versus.json'), 'utf8'));
  return [
    ...certs.map(c => ({ name: `js/data/certifications/${c.slug}.js`, raw: c,
      out: [`${c.slug}/index.html`, `${c.slug}/how-to-book/index.html`, `js/data/certifications/full/${c.slug}.js`] })),
    { name: 'data/versus.json', raw: versus, out: ['vs', ...versus.pairs.map(p => `vs/${p.slug}`)].map(r => `${r}/index.html`) },
  ];
}

// The strings that must be gone once a dated change `d` has switched: its `now` text (long strings
// only, minus any also in `then`) and its `old` tokens.
export function bannedStrings(d) {
  const keep = new Set(allStrings(resolveDated(d.then, d.on)).map(([, v]) => v));
  return [...allStrings(resolveDated(d.now, d.on)).map(([, v]) => v).filter(v => v.length >= 12 && !keep.has(v)), ...(d.old || [])];
}

const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const forms = s => [...new Set([s, esc(s), JSON.stringify(s).slice(1, -1)])];

// Generated files that still show a value whose change date (<= date) has passed: the site needs a build.
export function staleOutputs(ROOT, scopes, date) {
  const stale = [];
  for (const sc of scopes) for (const d of listDated(sc.raw)) {
    if (d.on > date) continue;
    const banned = bannedStrings(d).flatMap(forms);
    for (const rel of sc.out) {
      const f = path.join(ROOT, rel);
      if (!fs.existsSync(f)) continue;
      const text = fs.readFileSync(f, 'utf8');
      const hit = banned.find(b => text.includes(b));
      if (hit) stale.push({ rel, hit, on: d.on, where: `${sc.name} ${d.path}` });
    }
  }
  return stale;
}
