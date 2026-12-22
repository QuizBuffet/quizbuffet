// Embed widget, called from build-seo.mjs with its helpers (see "Embed widget" in CLAUDE.md):
//   embed/<slug>/index.html   noindex page another site puts in an iframe: a short quiz from that
//                             test (5 or 10 questions, ?n=), UI language ?lang= (en, es, fr, de, sw, any js/i18n language).
//                             Canonical to the cert page, never listed in sitemap/feed/llms.
//                             Loads only js/embed/initEmbed.js (not the SPA) and gtag.
//   data/embed/<slug>.json    the question pool that page draws from: up to EMBED_POOL short
//                             questions spread over every domain, no code blocks, only the right
//                             answer's explanation. Picked by a stable hash, so a rebuild changes
//                             the file only when the bank changed.
//   js/data/embedStrings.js   GENERATED embed.* strings of every language, for the embed page.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { t } from '../js/i18n/t.js';

export const EMBED_POOL = 80;
const MAX_Q = 600; // characters of stem plus answers, so a question fits a small iframe
const MAX_E = 600; // characters of the right answer's explanation

const rank = s => crypto.createHash('sha1').update(s).digest('hex');

function pickPool(cert, loadQs, clean, signs = {}) {
  const short = (q, relax) => {
    const len = q.text.length + q.answers.reduce((n, a) => n + a.text.length, 0);
    const e = (q.explanations?.[q.correct] || '').length;
    return relax || (len <= MAX_Q && e <= MAX_E && e >= 15);
  };
  const usable = q => q && q.text && !q.code && Array.isArray(q.answers) && q.answers.length === 4
    && q.answers.every(a => a.text && !a.code) && /^[abcd]$/.test(q.correct);
  for (const relax of [false, true]) {
    // Strict: a stable hash order. Relaxed (a bank of long questions): the shortest first, and fewer.
    const size = q => q.text.length + q.answers.reduce((n, a) => n + a.text.length, 0) + (q.explanations?.[q.correct] || '').length;
    const lists = cert.domains.map(d => loadQs(cert.slug, d.slug)
      .filter(q => usable(q) && short(q, relax))
      .map(q => ({ d: d.slug, q, h: relax ? String(size(q)).padStart(8, '0') : rank(`${cert.slug}/${d.slug}#${q.id}`) }))
      .sort((a, b) => (a.h < b.h ? -1 : 1)));
    const max = relax ? EMBED_POOL / 2 : EMBED_POOL;
    const pool = [];
    for (let i = 0; pool.length < max && lists.some(l => l.length > i); i++) {
      for (const l of lists) if (l[i] && pool.length < max) pool.push(l[i]);
    }
    if (pool.length >= 20 || relax) {
      return pool.map(({ d, q }) => ({
        k: `${d}#${q.id}`,
        t: clean(q.text),
        a: q.answers.map(a => clean(a.text)),
        r: q.correct,
        e: clean(q.explanations?.[q.correct] || ''),
        f: q.difficulty || '',
        // The sign the question shows: [id, width, height, alt] (js/data/signImages.js).
        ...(q.sign && signs[q.sign] ? { s: [q.sign, ...signs[q.sign]] } : {}),
      }));
    }
  }
  return [];
}

function embedHtml({ cert, SITE, esc, consentBlock, lang }) {
  const T = (k, v) => t(k, v, lang);
  const title = T('embed.iframeTitle', { name: cert.name });
  return `<!DOCTYPE html>
<html lang="${esc(lang)}" data-shell="1" data-embed="${esc(cert.slug)}" data-lang="${esc(lang)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)} | QuizBuffet</title>
  <meta name="robots" content="noindex,follow">
  <link rel="canonical" href="${SITE}/${cert.slug}/">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  ${consentBlock}
  <style>
    :root{--e-bg:#fff;--e-text:#1c1c1c;--e-mid:#4f4f4f;--e-line:#8a8a8a;--e-soft:#f3f3f1;--e-link:#0b57d0;--e-ok:#17602f;--e-okbg:#e9f5ec;--e-bad:#a11d1d;--e-badbg:#fbecec}
    *{box-sizing:border-box}
    html,body{margin:0;height:100%}
    body{display:flex;flex-direction:column;background:var(--e-bg);color:var(--e-text);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
    body{max-width:640px;margin:0 auto}
    a{color:var(--e-link)}
    .eb-top{display:flex;align-items:center;gap:.5rem;padding:.45rem .75rem;border-bottom:1px solid var(--e-line);font-size:.8rem;color:var(--e-mid)}
    .eb-brand{font-weight:700;color:var(--e-text);text-decoration:none;white-space:nowrap}
    .eb-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .eb-step{white-space:nowrap}
    .eb-main{flex:1;overflow:auto;padding:.7rem .75rem}
    .eb-q{margin:0 0 .65rem;font-weight:600;font-size:1rem}
    .eb-sign{display:flex;align-items:center;justify-content:center;height:104px;margin:0 0 .6rem;padding:8px;border-radius:8px;background:#e9e7e0}
    .eb-sign img{max-width:100%;max-height:100%;object-fit:contain}
    .eb-q code,.eb-a code,.eb-exp code{font:.9em ui-monospace,Menlo,Consolas,monospace;background:var(--e-soft);padding:0 .2em;border-radius:3px}
    .eb-ans{display:grid;gap:.4rem}
    .eb-a{display:flex;gap:.5rem;align-items:flex-start;width:100%;min-height:44px;padding:.5rem .65rem;text-align:left;font:inherit;color:var(--e-text);background:var(--e-bg);border:1px solid var(--e-line);border-radius:8px;cursor:pointer}
    .eb-a:hover:not(:disabled),.eb-a:focus-visible{border-color:var(--e-text);background:var(--e-soft)}
    .eb-a:disabled{cursor:default}
    .eb-a b{flex:none}
    .eb-a.is-right{border:2px solid var(--e-ok);background:var(--e-okbg);color:var(--e-ok)}
    .eb-a.is-wrong{border:2px solid var(--e-bad);background:var(--e-badbg);color:var(--e-bad)}
    .eb-a.is-right *,.eb-a.is-wrong *{color:inherit}
    .eb-verdict{margin:.7rem 0 .25rem;font-weight:700}
    .eb-verdict.ok{color:var(--e-ok)}.eb-verdict.bad{color:var(--e-bad)}
    .eb-exp{margin:0 0 .6rem;color:var(--e-text)}
    .eb-row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}
    .eb-btn{min-height:44px;padding:.5rem 1rem;font:inherit;font-weight:700;color:var(--e-bg);background:var(--e-text);border:0;border-radius:8px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}
    .eb-link{min-height:44px;display:inline-flex;align-items:center;padding:0 .25rem;font:inherit;color:var(--e-link);background:none;border:0;text-decoration:underline;cursor:pointer}
    .eb-report{font-size:.85rem;color:var(--e-mid)}
    .eb-reasons{margin:.25rem 0 0;padding:.5rem .65rem;border:1px solid var(--e-line);border-radius:8px}
    .eb-reasons p{margin:0 0 .25rem;font-size:.9rem}
    .eb-score{font-size:1.25rem;font-weight:700;margin:.4rem 0 .8rem}
    .eb-foot{padding:.4rem .75rem;border-top:1px solid var(--e-line);font-size:.85rem;text-align:center}
    .eb-foot a{display:inline-block;padding:.35rem 0;font-weight:600}
    :focus-visible{outline:2px solid var(--e-link);outline-offset:2px}
  </style>
  <script type="module" src="/js/embed/initEmbed.js"></script>
</head>
<body>
  <div class="eb-top"><a class="eb-brand" href="/?utm_source=embed&amp;utm_medium=referral&amp;utm_campaign=embed_widget" target="_blank" rel="noopener">QuizBuffet</a><span class="eb-name">${esc(cert.name)}</span><span class="eb-step" id="eb-step" aria-live="polite"></span></div>
  <main class="eb-main" id="eb-main"><p>${esc(T('embed.loading'))}</p><noscript><p>${esc(T('embed.noscript'))}</p></noscript></main>
  <div class="eb-foot"><a id="eb-more" href="/${cert.slug}/?utm_source=embed&amp;utm_medium=referral&amp;utm_campaign=embed_widget" target="_blank" rel="noopener">${esc(T('embed.more'))}</a></div>
</body>
</html>
`;
}

// Every embed.* key of every language, for js/embed (the embed page does not load the dictionaries).
async function writeStrings(ROOT) {
  const dir = path.join(ROOT, 'js', 'i18n');
  const langs = fs.readdirSync(dir).filter(f => /^[a-z]{2,3}\.js$/.test(f)).map(f => f.slice(0, -3)).sort();
  const out = {};
  for (const l of langs) {
    const d = (await import(pathToFileURL(path.join(dir, `${l}.js`)).href)).default;
    out[l] = Object.fromEntries(Object.entries(d).filter(([k]) => k.startsWith('embed.')).map(([k, v]) => [k.slice(6), v]));
  }
  const file = path.join(ROOT, 'js', 'data', 'embedStrings.js');
  const src = `// GENERATED by scripts/build-embed.mjs: the embed.* strings of every language, for the embed page (js/embed).\nexport const EMBED_STRINGS = ${JSON.stringify(out)};\n`;
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== src) fs.writeFileSync(file, src);
  return langs;
}

export async function buildEmbedPages({ ROOT, SITE, htmlEscape, noDash, writeClean, certifications, loadDomainQuestions, consentBlock, signs }) {
  if (certifications.some(c => c.slug === 'embed')) throw new Error('embed: this slug collides with the embed widget route');
  const langs = await writeStrings(ROOT);
  const dataDir = path.join(ROOT, 'data', 'embed');
  fs.mkdirSync(dataDir, { recursive: true });
  const keep = new Set();
  let pages = 0, total = 0;
  for (const cert of certifications) {
    const q = pickPool(cert, loadDomainQuestions, noDash, signs);
    if (!q.length) continue;
    const lang = String(cert.lang || 'en').toLowerCase();
    const json = JSON.stringify({ slug: cert.slug, name: noDash(cert.name), lang, q });
    const file = path.join(dataDir, `${cert.slug}.json`);
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== json) fs.writeFileSync(file, json);
    keep.add(`${cert.slug}.json`);
    const dir = path.join(ROOT, 'embed', cert.slug);
    fs.mkdirSync(dir, { recursive: true });
    writeClean(path.join(dir, 'index.html'), embedHtml({ cert, SITE, esc: htmlEscape, consentBlock, lang: langs.includes(lang) ? lang : 'en' }));
    pages++; total += q.length;
  }
  for (const f of fs.readdirSync(dataDir)) if (!keep.has(f)) fs.unlinkSync(path.join(dataDir, f));
  for (const d of fs.existsSync(path.join(ROOT, 'embed')) ? fs.readdirSync(path.join(ROOT, 'embed')) : []) {
    if (!keep.has(`${d}.json`)) fs.rmSync(path.join(ROOT, 'embed', d), { recursive: true, force: true });
  }
  return { pages, total };
}
