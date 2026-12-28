// Offline ("Save this course") manifests. Called at the end of build-seo.mjs, after every
// HTML file is written and CSS-stamped, so the byte counts and hashes match what ships.
//
// data/offline/core.json   the shared app shell every saved course needs: the JS module graph
//                          reached from js/app.js (minus per-cert lazy files), the CSS, the
//                          small data JSON the app fetches, icons, home, /progress/, /daily/
//                          (with its own initDailyPage.js graph), /offline.html
// data/offline/<slug>.json one live cert: its landing page, domain pages, quiz and mix shells,
//                          domain question JSON, and its lazy full/acronyms/services modules
//
// Each file: { slug, name, lang, version, date, bytes, gz, files: [[url, bytes, hash], ...] }.
// version is a hash of every file hash, so the browser refreshes a saved course only when
// something in it changed, and only the files whose hash changed (js/offline/syncCache.js).
// date is the build day the version last changed (kept when the version is unchanged).
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import zlib from 'zlib';
import { pathToFileURL } from 'url';

const sha = buf => crypto.createHash('sha1').update(buf).digest('hex').slice(0, 10);

// Static import/export-from, side-effect import, and import('literal' or `template`).
const IMPORT_RES = [
  /(?:^|[\s;])(?:import|export)\s[^'"`;]*?\sfrom\s*['"]([^'"]+)['"]/g,
  /(?:^|[\s;])import\s*['"]([^'"]+)['"]/g,
  /import\(\s*['"]([^'"]+)['"]\s*\)/g,
];
const TEMPLATE_RE = /import\(\s*`([^`]+)`\s*\)/g;
const FETCH_RE = /fetch\(\s*['"`](\/data\/[^'"`$]+\.json)['"`]/g;

function crawl(root, entries) {
  const seen = new Set();
  const perCert = new Set(); // templates like js/data/acronyms/${slug}.js
  const dataUrls = new Set();
  const stack = [...entries];
  while (stack.length) {
    const rel = stack.pop();
    if (seen.has(rel)) continue;
    const abs = path.join(root, rel);
    if (!fs.existsSync(abs)) continue;
    seen.add(rel);
    const src = fs.readFileSync(abs, 'utf8');
    const dir = path.posix.dirname(rel);
    const add = spec => { if (spec.startsWith('.')) stack.push(path.posix.normalize(path.posix.join(dir, spec))); };
    for (const re of IMPORT_RES) for (const m of src.matchAll(re)) add(m[1]);
    for (const m of src.matchAll(FETCH_RE)) dataUrls.add(m[1]);
    for (const m of src.matchAll(TEMPLATE_RE)) {
      const tpl = path.posix.normalize(path.posix.join(dir, m[1]));
      if (/\$\{[^}]*slug[^}]*\}/i.test(tpl)) { perCert.add(tpl.replace(/\$\{[^}]+\}/g, '{slug}')); continue; }
      // Any other variable (the language code in loadLang): every matching file in that folder.
      const tdir = path.posix.dirname(tpl);
      const re = new RegExp('^' + path.posix.basename(tpl).replace(/[.]/g, '\\.').replace(/\$\{[^}]+\}/g, '[a-z]{2,3}') + '$');
      for (const f of fs.readdirSync(path.join(root, tdir))) if (re.test(f)) stack.push(path.posix.join(tdir, f));
    }
  }
  return { modules: [...seen].sort(), perCert: [...perCert].sort(), dataUrls: [...dataUrls].sort() };
}

// URL -> file on disk ('/x/' serves x/index.html).
const fileOf = (root, url) => path.join(root, url.endsWith('/') ? url + 'index.html' : url);

function describe(root, urls) {
  const files = [];
  let bytes = 0, gz = 0;
  for (const url of urls) {
    const f = fileOf(root, url);
    if (!fs.existsSync(f)) continue;
    const buf = fs.readFileSync(f);
    files.push([url, buf.length, sha(buf)]);
    bytes += buf.length;
    gz += zlib.gzipSync(buf, { level: 6 }).length;
  }
  return { files, bytes, gz, version: sha(files.map(x => x[0] + x[2]).join('\n')) };
}

function write(outDir, name, meta, today) {
  const out = path.join(outDir, `${name}.json`);
  let date = today;
  try {
    const prev = JSON.parse(fs.readFileSync(out, 'utf8'));
    if (prev.version === meta.version && prev.date) date = prev.date;
  } catch (_) { /* new file */ }
  const json = JSON.stringify({ ...meta, date });
  if (!fs.existsSync(out) || fs.readFileSync(out, 'utf8') !== json) fs.writeFileSync(out, json);
}

const PAGE_KEYS = ['pageTitle', 'pageLead', 'pageNone', 'pageRetry', 'pageHome', 'listRow'];

// /offline.html: what the service worker shows for a page that is not saved while the phone is
// offline. Self-contained (no module imports, so it works from one cached file): the strings
// of every language come from the dictionaries, picked by the browser language, and the list of
// saved courses is read from the course caches. noindex; listed in no sitemap. Call it before
// the CSS stamp so its stylesheet link gets the ?v= stamp like every other page.
export async function writeOfflinePage(root) {
  const dir = path.join(root, 'js', 'i18n');
  const langs = fs.readdirSync(dir).filter(f => /^[a-z]{2,3}\.js$/.test(f)).map(f => f.slice(0, -3)).sort();
  const strings = {};
  for (const l of langs) {
    const d = (await import(pathToFileURL(path.join(dir, `${l}.js`)).href)).default;
    strings[l] = Object.fromEntries(PAGE_KEYS.map(k => [k, d[`offline.${k}`]]));
  }
  const json = JSON.stringify(strings).replace(/</g, '\\u003c');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>QuizBuffet</title>
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="manifest" href="/manifest.json">
  <meta name="theme-color" content="#333333">
  <script>try{var t=localStorage.getItem('qb_theme');if(t==='dark'||!t&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches){var h=document.documentElement;h.dataset.theme='dark';h.style.colorScheme='dark';h.style.backgroundColor={white:'#14213f',buffet:'#131a2d',navy:'#0c1f48',terminal:'#0f2818',amber:'#0c0918',classic:'#000',pink:'#2a1024',neon:'#03000c'}[localStorage.getItem('qb_color')||'white']||'#181818'}document.documentElement.dataset.color=localStorage.getItem('qb_color')||'white';}catch(e){}</script>
  <link rel="stylesheet" href="/css/style.min.css">
  <style>.off-wrap{max-width:36rem;margin:3rem auto;padding:0 1rem;color:var(--text)}.off-wrap ul{padding-left:1.2rem}.off-wrap li{margin:.5rem 0}.off-wrap a{color:var(--text);font-weight:600}.off-note{color:var(--text-mid)}</style>
</head>
<body>
  <main class="off-wrap" id="off"></main>
  <script>
  (function(){
    var S=${json};
    var lang=(navigator.language||'en').slice(0,2).toLowerCase();if(!S[lang])lang='en';var s=S[lang];
    document.documentElement.lang=lang;
    function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
    function mb(b){return new Intl.NumberFormat(lang==='en'?undefined:lang,{minimumFractionDigits:1,maximumFractionDigits:1}).format(Math.max(.1,b/1048576));}
    function day(d){try{return new Date(d+'T00:00:00Z').toLocaleDateString(lang==='en'?'en-US':lang,{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});}catch(e){return d;}}
    function fill(v,o){return v.replace(/\\{(\\w+)\\}/g,function(m,k){return k in o?o[k]:m;});}
    function draw(list){
      var h='<h1>'+esc(s.pageTitle)+'</h1>';
      if(list.length){h+='<p>'+esc(s.pageLead)+'</p><ul>'+list.map(function(c){return '<li><a href="/'+esc(c.slug)+'/">'+esc(c.name)+'</a> <span class="off-note">'+esc(fill(s.listRow,{mb:mb(c.bytes),date:day(c.date)}))+'</span></li>';}).join('')+'</ul>';}
      else{h+='<p>'+esc(s.pageNone)+'</p>';}
      h+='<p><a href="" id="off-retry">'+esc(s.pageRetry)+'</a> &middot; <a href="/">'+esc(s.pageHome)+'</a></p>';
      document.getElementById('off').innerHTML=h;
      document.getElementById('off-retry').addEventListener('click',function(e){e.preventDefault();location.reload();});
    }
    if(!('caches' in window)){draw([]);return;}
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){return k.indexOf('qb-course-')===0;}).map(function(k){
        var slug=k.slice(10);
        return caches.open(k).then(function(c){return c.match('/data/offline/'+slug+'.json');}).then(function(r){return r?r.json():null;}).catch(function(){return null;});
      }));
    }).then(function(m){draw(m.filter(Boolean).sort(function(a,b){return String(a.name).localeCompare(String(b.name));}));},function(){draw([]);});
  })();
  </script>
</body>
</html>
`;
  fs.writeFileSync(path.join(root, 'offline.html'), html);
}

export function buildOffline(root, certs, today) {
  const outDir = path.join(root, 'data', 'offline');
  fs.mkdirSync(outDir, { recursive: true });
  // /daily/ boots its own module beside app.js (a <script> tag), so its graph is crawled too.
  const { modules, perCert, dataUrls } = crawl(root, ['js/app.js', 'js/pages/daily/initDailyPage.js']);

  // Tab icons only: the install icons in manifest.json are fetched by the browser itself at install.
  const icons = ['/favicon.ico', '/favicon-16x16.png', '/favicon-32x32.png', '/apple-icon-180x180.png'];
  // Country flags shown before some cert names (js/components/flag/flagHTML.js): a few KB.
  const flags = fs.readdirSync(path.join(root, 'icons', 'flags')).filter(f => f.endsWith('.svg')).map(f => `/icons/flags/${f}`);

  // Site fonts, self-hosted since 2026-12-28 (FONT_FACES in build-seo.mjs); the hub's Inter and
  // Libre Baskerville are not offline pages, so they are left out.
  const fonts = ['nunito-latin', 'playfair-600-latin', 'playfair-400i-latin', 'imfell-latin'].map(f => `/fonts/${f}.woff2`);

  const coreUrls = [
    '/', '/progress/', '/daily/', '/offline.html', '/manifest.json', '/css/style.min.css',
    ...icons, ...flags, ...fonts, ...dataUrls, ...modules.map(m => '/' + m),
  ];
  const core = describe(root, coreUrls);
  write(outDir, 'core', { slug: 'core', ...core }, today);

  const keep = new Set(['core.json']);
  const sizes = [];
  for (const cert of certs) {
    const s = cert.slug;
    // The quiz chunk index (scripts/build-chunks.mjs) is saved; the chunks are not: offline the
    // quiz reads the saved domain files instead (js/loader/resolveStub.js), so a course never
    // holds the same questions twice.
    // page-titles: the SPA's in-app titles for this test (js/components/meta/loadPageTitles.js).
    const urls = [`/${s}/`, `/${s}/mix/`, `/data/chunks/${s}/index.json`, `/data/page-titles/${s}.json`];
    const signs = new Set();
    for (const d of cert.domains) {
      urls.push(`/${s}/${d.slug}/`, `/${s}/${d.slug}/quiz/`, `/data/certifications/${s}/${d.slug}.json`);
      // Question images: every sign this test's questions show (their `sign` field, icons/signs/).
      const file = path.join(root, 'data', 'certifications', s, `${d.slug}.json`);
      if (fs.existsSync(file)) for (const m of fs.readFileSync(file, 'utf8').matchAll(/"sign":"([a-z0-9-]+)"/g)) signs.add(m[1]);
    }
    for (const id of [...signs].sort()) urls.push(`/icons/signs/${id}.svg`);
    for (const tpl of perCert) urls.push('/' + tpl.replace('{slug}', s));
    const meta = describe(root, urls);
    // The shared shell's size, rounded to 0.1 MB so a small JS change does not rewrite all
    // course files: the page adds it to the size it shows when no course is saved yet.
    const r = b => Math.round(b / 104858) * 104858;
    write(outDir, s, { slug: s, name: cert.name, lang: cert.lang || 'en', ...meta, core: [r(core.bytes), r(core.gz)] }, today);
    keep.add(`${s}.json`);
    sizes.push(meta.bytes);
  }
  for (const f of fs.readdirSync(outDir)) if (!keep.has(f)) fs.unlinkSync(path.join(outDir, f));

  const mb = b => (b / 1048576).toFixed(1);
  sizes.sort((a, b) => a - b);
  console.log(`  ✓ data/offline: core ${mb(core.bytes)} MB (${core.files.length} files), ${certs.length} courses ${mb(sizes[0])}-${mb(sizes[sizes.length - 1])} MB`);
}
