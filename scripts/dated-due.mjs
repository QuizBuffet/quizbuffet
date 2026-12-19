// Is a rebuild due for a dated change (scripts/lib/resolveDated.mjs)? Prints due=true when any
// generated page still shows a value whose change date has passed, due=false otherwise, and appends
// the same line to $GITHUB_OUTPUT when set. Used by .github/workflows/scheduled-rebuild.yml, so the
// daily run builds and commits only when something actually switched (and catches up after a missed day).
import fs from 'node:fs';
import path from 'node:path';
import { buildDate } from './lib/resolveDated.mjs';
import { loadDatedScopes, staleOutputs } from './lib/datedScopes.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const stale = staleOutputs(ROOT, await loadDatedScopes(ROOT), buildDate());
for (const s of stale) console.log(`${s.rel}: ${s.where} switched on ${s.on}`);
const line = `due=${stale.length > 0}`;
console.log(line);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `${line}\n`);
