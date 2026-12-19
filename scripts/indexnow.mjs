#!/usr/bin/env node
// Tell IndexNow (Bing, and through it ChatGPT search and Copilot; also Yandex, Naver, Seznam)
// which pages changed in a deploy: every sitemap.xml <loc> whose <lastmod> differs between the
// base commit and the head commit, plus every new <loc>. Removed URLs are not sent.
//
// Usage: node scripts/indexnow.mjs [--base <rev>] [--head <rev>] [--dry-run]
//   --base  the commit that was live before this deploy (default HEAD~1)
//   --head  the commit being deployed (default HEAD)
//   --dry-run  print what would be sent, send nothing
//
// Safe by design: if either sitemap cannot be read from git (shallow clone, unknown commit,
// first deploy), it sends nothing rather than every URL. It always exits 0, so a failed ping
// never fails a deploy. Key file: /<KEY>.txt at the site root (contains the key itself).
// Docs: https://www.indexnow.org/documentation

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOST = 'quizbuffet.com';
const KEY = 'b5913fcade434b0590464f5192050782';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const CAP = 10000;

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : def;
};
const dryRun = args.includes('--dry-run');
const base = opt('--base', 'HEAD~1');
const head = opt('--head', 'HEAD');

function sitemapAt(rev) {
  try {
    return execFileSync('git', ['show', `${rev}:sitemap.xml`], {
      cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'],
    });
  } catch {
    return null;
  }
}

function parse(xml) {
  const map = new Map();
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = /<loc>([^<]+)<\/loc>/.exec(m[1]);
    if (!loc) continue;
    const mod = /<lastmod>([^<]+)<\/lastmod>/.exec(m[1]);
    map.set(loc[1].trim(), mod ? mod[1].trim() : '');
  }
  return map;
}

function done(msg) {
  console.log(`IndexNow: ${msg}`);
  process.exit(0);
}

if (!fs.existsSync(path.join(ROOT, `${KEY}.txt`))) done(`key file ${KEY}.txt missing at the site root, sending nothing.`);

const oldXml = sitemapAt(base);
const newXml = sitemapAt(head);
if (oldXml === null || newXml === null) {
  done(`cannot read sitemap.xml at ${oldXml === null ? base : head}, sending nothing.`);
}

const before = parse(oldXml);
const after = parse(newXml);
if (!after.size) done('head sitemap has no URLs, sending nothing.');

const changed = [];
for (const [loc, mod] of after) {
  if (!loc.startsWith(`https://${HOST}/`)) continue;
  if (!before.has(loc) || before.get(loc) !== mod) changed.push(loc);
}
const urlList = changed.slice(0, CAP);

console.log(`IndexNow: ${base} -> ${head}: ${after.size} URLs in sitemap, ${changed.length} new or changed lastmod${changed.length > CAP ? `, capped at ${CAP}` : ''}.`);
if (!urlList.length) done('nothing to send.');

if (dryRun) {
  for (const u of urlList) console.log(`  ${u}`);
  done(`dry run, would send ${urlList.length} URLs.`);
}

try {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(30000),
  });
  const text = await res.text().catch(() => '');
  done(`sent ${urlList.length} URLs, status ${res.status} ${res.statusText}${text ? `: ${text.slice(0, 300)}` : ''}`);
} catch (err) {
  done(`request failed (${err.message}), nothing else to do.`);
}
