// Is a rebuild due for a dated change (scripts/lib/resolveDated.mjs)? Prints due=true when any
// generated page still shows a value whose change date has passed, due=false otherwise, and appends
// the same line to $GITHUB_OUTPUT when set. Also due when a page's title year is stale (January 1,
// scripts/lib/titleYear.mjs). Used by .github/workflows/scheduled-rebuild.yml, so the daily run builds and commits only when something actually switched (and catches up after a missed day).
import fs from 'node:fs';
import path from 'node:path';
import { buildDate } from './lib/resolveDated.mjs';
import { loadDatedScopes, staleOutputs } from './lib/datedScopes.mjs';
import { loadTitleYears, staleTitleYears } from './lib/titleYear.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const date = buildDate();
const stale = staleOutputs(ROOT, await loadDatedScopes(ROOT), date);
for (const s of stale) console.log(`${s.rel}: ${s.where} switched on ${s.on}`);
// Year in titles (scripts/lib/titleYear.mjs): due on January 1, or when a bank stops being current.
const years = staleTitleYears(ROOT, await loadTitleYears(ROOT, date), date);
for (const s of years.slice(0, 20)) console.log(`${s.rel}: ${s.why}`);
if (years.length > 20) console.log(`... and ${years.length - 20} more pages with a stale title year`);
const line = `due=${stale.length + years.length > 0}`;
console.log(line);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `${line}\n`);
