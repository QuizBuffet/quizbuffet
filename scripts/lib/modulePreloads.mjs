// <link rel="modulepreload"> lines for every module a page's entry files import statically.
// The site ships unbundled ES modules (one function per file), so without these hints the browser
// finds each import only after its parent has arrived: the home page's 147 modules came in about
// 11 round-trip waves (6 levels under app.js, then 5 more under the route's init). With the hints
// they are requested together. Only static imports are followed: a dynamic import() target
// (idle-time and per-click code) is listed only when it is passed as an entry, like the route's init.
import fs from 'node:fs';
import path from 'node:path';

const STATIC_RES = [
  /(?:^|[\s;])(?:import|export)\s[^'"`;()]*?\sfrom\s*['"]([^'"]+)['"]/g,
  /(?:^|[\s;])import\s*['"]([^'"]+)['"]/g,
];

// One entry after the other (app.js and everything under it before the route's init), each
// breadth first: servers that send equal-priority responses in request order then deliver the
// modules the first render needs first.
export function staticModuleGraph(root, entries) {
  const seen = new Set();
  for (const entry of entries) {
    const queue = [entry];
    while (queue.length) {
      const rel = queue.shift();
      if (seen.has(rel) || !fs.existsSync(path.join(root, rel))) continue;
      seen.add(rel);
      const src = fs.readFileSync(path.join(root, rel), 'utf8');
      const dir = path.posix.dirname(rel);
      for (const re of STATIC_RES) {
        for (const m of src.matchAll(re)) {
          if (m[1].startsWith('.')) queue.push(path.posix.normalize(path.posix.join(dir, m[1])));
        }
      }
    }
  }
  return [...seen];
}

export function modulePreloadsHtml(root, entries, indent = '  ') {
  return staticModuleGraph(root, entries)
    .map(rel => `${indent}<link rel="modulepreload" href="/${rel}">`)
    .join('\n');
}
