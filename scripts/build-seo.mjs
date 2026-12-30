// Generates per-cert static HTML pages with full SEO metadata, JSON-LD (Course + FAQPage),
// per-cert OG images, and a fresh sitemap. Run with: node scripts/build-seo.mjs

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { buildToeflPages } from './build-toefl.mjs';
import { buildRoadmapPages, loadRoadmaps, pathsByCert, pathName } from './build-roadmaps.mjs';
import { buildDailyPage } from './build-daily.mjs';
import { buildScramble } from './build-scramble.mjs';
import { buildBookingPages, bookingLinkHtml } from './build-booking.mjs';
import { buildAcronymPages, acronymLinkHtml } from './build-acronym-pages.mjs';
import { ACRO_PAGE } from '../js/data/acronymPage.js';
import { buildVersusPages, loadVersus, loadVersusRaw, versusLinksHtml, VS_DIR } from './build-versus.mjs';
import { buildDate, resolveDated, listDated, latestSwitch } from './lib/resolveDated.mjs';
import { titleYear, fillSeoTitle, pickSeoTitle, yearMark } from './lib/titleYear.mjs';
import { buildEmbedPages } from './build-embed.mjs';
import { buildSignImages } from './build-signs.mjs';
import { pickCertSamples, certSamplesHtml, certSamplesLd, certTermsHtml, staticSignHtml } from './lib/certStatic.mjs';
import { buildTeachersPages } from './build-teachers.mjs';
import { buildSubnettingPage, subnetLinkHtml } from './build-subnetting.mjs';
import { buildTypingPage, typingLastmod } from './build-typing.mjs';
import { sisterLinks, SISTER_UTM } from '../js/data/sisterLinks.js';
import { buildCollegePage } from './build-college.mjs';
import { buildOtherSidePage } from './build-other-side.mjs';
import { buildMentalMathPage } from './build-mental-math.mjs';
import { buildArmyTestPage } from './build-army-test.mjs';
import { buildPianoPage } from './build-piano.mjs';
import { buildPeriodicTablePage } from './build-periodic-table.mjs';
import { buildMorsePage } from './build-morse.mjs';
import { buildMapsPage } from './build-maps.mjs';
import { buildDetectivePage } from './build-detective.mjs';
import { buildMannersPage } from './build-manners.mjs';
import { buildFamousWordsPage, famousWordsLastmod } from './build-famous-words.mjs';
import { buildShorthandPage } from './build-shorthand.mjs';
import { buildSkyPage } from './build-sky.mjs';
import { buildDrawingPage } from './build-drawing.mjs';
import { buildChessPage } from './build-chess.mjs';
import { buildFlagsPage, flagsLastmod } from './build-flags.mjs';
import { buildAnatomyPage } from './build-anatomy.mjs';
import { buildKnotsPage } from './build-knots.mjs';
import { buildSiteMapPage } from './build-site-map.mjs';
import { buildOffline, writeOfflinePage } from './build-offline.mjs';
import { modulePreloadsHtml } from './lib/modulePreloads.mjs';
import { starsAndStripesOgSvg } from './og-stars-and-stripes.mjs';
import { homeBannerHtml } from '../js/components/homeBanner/homeBannerHtml.js';
import { jumbotronHtml } from '../js/components/jumbotron/jumbotronHtml.js';
import { homeFirstHtml } from '../js/components/homeFirst/homeFirstHtml.js';
import { otherSidePromoHtml } from '../js/components/otherSidePromo/otherSidePromoHtml.js';
import { OTHER_SIDE } from '../js/data/otherSide.js';
import { EXTRA_EXAMS } from '../js/data/certifications/extraExams.js';
import { t } from '../js/i18n/t.js';
import { loadLang } from '../js/i18n/loadLang.js';
import { fmtNum } from '../js/i18n/fmtNum.js';
import { fmtPct } from '../js/i18n/fmtPct.js';
import { fmtDate } from '../js/i18n/fmtDate.js';
import { ogLocale } from '../js/i18n/ogLocale.js';
import { certLocale } from '../js/i18n/certLocale.js';
import { flagHTML } from '../js/components/flag/flagHTML.js';
import { examBadgeHtml } from '../js/components/examBadge/examBadgeHtml.js';
import { versionPickerHtml } from '../js/components/testGroup/versionPickerHtml.js';
import { hiddenOnHome } from '../js/utils/testGroup/hiddenOnHome.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const SITE = 'https://quizbuffet.com';
// J3 split js/data/certifications/index.js into a light bundle (only fields every browser
// page needs eagerly) plus per-cert lazy files for the rest. This script needs every field
// (exam, faq, guide, seoName, ...) for every cert, so it reads the per-cert source files
// directly instead, same as scripts/check-salaries.mjs and scripts/check-weights.mjs already
// do, and the same order-of-truth build-certs.mjs uses to generate that bundle.
const CERTS_DIR = path.join(ROOT, 'js', 'data', 'certifications');
const { order: CERT_ORDER } = await import(pathToFileURL(path.join(CERTS_DIR, '_manifest.js')).href);
const RAW_CERTS = await Promise.all(
  CERT_ORDER.map(async slug => (await import(pathToFileURL(path.join(CERTS_DIR, `${slug}.js`)).href)).cert)
);
// Dated changes (scripts/lib/resolveDated.mjs): every { now, on, then } value in the metadata is
// resolved against the build date here, once, so nothing below ever sees the raw form.
const BUILD_DATE = buildDate();
const certifications = RAW_CERTS.map(c => resolveDated(c, BUILD_DATE));
// Question images: writes js/data/signImages.js and keeps its table ({ id: [w, h, alt] }) for
// the static samples and the embed pool (scripts/build-signs.mjs).
const SIGNS = buildSignImages(ROOT);
// slug -> latest dated change already applied ('' if none): the page content changed that day.
const DATED_SWITCH = new Map(RAW_CERTS.map(c => [c.slug, latestSwitch(c, BUILD_DATE)]));
// Year in titles (scripts/lib/titleYear.mjs): '2026' while the cert's bank is current, else ''.
const RAW_BY_SLUG = new Map(RAW_CERTS.map(c => [c.slug, c]));
const yearFor = cert => titleYear(RAW_BY_SLUG.get(cert.slug), lastCommitDate(`data/certifications/${cert.slug}`), BUILD_DATE);
const TODAY = new Date().toISOString().slice(0, 10);
// Light/dark before first paint, in every page's inline <head> script: a stored qb_theme wins, else
// the system setting (prefers-color-scheme). In dark mode it also paints <html> with that colour
// theme's dark --bg and sets color-scheme, because the stylesheet loads async (preload + onload) and
// the page would otherwise show white until it arrives. The colours must equal the dark --bg of each
// [data-color][data-theme="dark"] block in css/style.css (scripts/audit.mjs checks it); the same
// string is in build-offline.mjs, index.html, about/, cpa/, privacy/ and 404.html.
// Web fonts on cert and domain pages (Nunito, Playfair Display, IM Fell English SC; latin and
// latin-ext) are declared in the page itself, not through the async Google Fonts stylesheet: when
// that stylesheet arrived after the SPA's first paint its faces were new, the files were already
// fetched (preloaded, or fast), and Chrome swapped the fonts in late, so the hero H1 and the text
// under it rewrapped (CLS 0.02 to 0.07, measured 2026-12-21). Declared here, the faces exist from
// the first layout and font-display optional either uses a file at once or never for that page
// view. Copied from the css2 URL the other pages load (Chrome user agent, 2026-12-21); when Google
// rotates the files, refresh this and the woff2 preloads together.
// Since 2026-12-28 (owner "make it light" notes) the files are self-hosted in /fonts/ (latin only,
// SIL Open Font License, see fonts/LICENSE.md): no connection to Google before the text can show.
// Every generated page uses this one string; the offline core lists /fonts/*.woff2.
const FONT_FACES = "<style>@font-face{font-family:'Nunito';font-style:normal;font-weight:400 700;font-display:optional;src:url(/fonts/nunito-latin.woff2) format('woff2')}@font-face{font-family:'Playfair Display';font-style:normal;font-weight:600;font-display:optional;src:url(/fonts/playfair-600-latin.woff2) format('woff2')}@font-face{font-family:'Playfair Display';font-style:italic;font-weight:400;font-display:optional;src:url(/fonts/playfair-400i-latin.woff2) format('woff2')}@font-face{font-family:'IM Fell English SC';font-style:normal;font-weight:400;font-display:optional;src:url(/fonts/imfell-latin.woff2) format('woff2')}</style>";
// Slow connections (owner "make it light" notes 2026-12-28): with Save-Data on, or a 2g connection,
// <html class="low-data"> before paint: lazy paintings are not shown (so never fetched) and the home
// banner does not auto-advance. Browsers without navigator.connection (Safari, Firefox) are unaffected.
const LOW_DATA_JS = "var nc=navigator.connection;if(nc&&(nc.saveData||/2g/.test(nc.effectiveType)))document.documentElement.classList.add('low-data');";
const THEME_HEAD_JS = "var t=localStorage.getItem('qb_theme');if(t==='dark'||!t&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches){var h=document.documentElement;h.dataset.theme='dark';h.style.colorScheme='dark';h.style.backgroundColor={white:'#14213f',buffet:'#131a2d',navy:'#0c1f48',terminal:'#0f2818',amber:'#0c0918',classic:'#000',pink:'#2a1024',neon:'#03000c'}[localStorage.getItem('qb_color')||'white']||'#181818'}";
// Roadmaps (scripts/build-roadmaps.mjs): cert slug -> path slugs, for the link on each cert page.
const ROADMAP_PATHS_BY_CERT = pathsByCert(loadRoadmaps(ROOT));
let ROADMAP_URLS = [];
// How to book it pages (scripts/build-booking.mjs): [{ loc, lastmod }] for the sitemap.
let BOOKING_URLS = [];
// Acronym pages (scripts/build-acronym-pages.mjs): [{ loc, lastmod }] for the sitemap.
let ACRONYM_URLS = [];
// Versus pages (scripts/build-versus.mjs, data/versus.json): pairs for the cert page "Compare with"
// line; VERSUS_URLS ([{ loc, lastmod }], hub first) for the sitemap.
const VERSUS = loadVersus(ROOT);
let VERSUS_URLS = [];

// i18n (docs/I18N.md): a cert with lang other than 'en' gets its page text from
// js/i18n/<lang>.js. English output is unchanged: raw numbers, '25%', en-US dates,
// whitespace squashed with \s (other languages keep their narrow no-break spaces).
const certLang = cert => String(cert?.lang || 'en').toLowerCase();
const isEnCert = cert => certLang(cert) === 'en';
const numFor = (cert, n) => (isEnCert(cert) ? String(n) : fmtNum(n, certLocale(cert)));
const pctFor = (cert, n) => (isEnCert(cert) ? `${n}%` : fmtPct(n, certLocale(cert)));
const squash = (cert, s) => String(s).trim().replace(isEnCert(cert) ? /\s+/g : /[ \t\r\n]+/g, ' ');
const htmlLangFor = cert => (isEnCert(cert) ? 'en' : certLocale(cert));
const inLanguageFor = cert => (isEnCert(cert) ? 'en-US' : certLocale(cert));
const ogLocaleMeta = cert => (isEnCert(cert) ? '' : `\n  <meta property="og:locale"      content="${ogLocale(certLang(cert), cert.country)}">`);
// Single-quoted JS string literal for the inline coming-soon script (same escaping as before).
// cert.bankWeights: the domain weights are each section's share of our question bank, not an
// official exam weighting (the weights stay in the metadata for check:weights), so pages take
// the existing no-weight wording instead of "X% of the exam".
const examWeight = (cert, d) => (cert.bankWeights ? 0 : d.weight);
const jsStr = s => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
for (const lang of new Set(certifications.map(certLang))) {
  if (lang !== 'en' && !(await loadLang(lang))) throw new Error(`No dictionary js/i18n/${lang}.js`);
}
// QuizBuffet is an Artivico Lab project. Declaring the parent on every Organization node
// ties the two entities together for Google (see TODO S2).
const PARENT_ORG = { '@type': 'Organization', 'name': 'Artivico Lab', 'alternateName': 'ArtivicoLab', 'url': 'https://artivicolab.com/' };
const ORG = { '@type': 'Organization', 'name': 'QuizBuffet', 'url': SITE, 'parentOrganization': PARENT_ORG };

// Human-readable display version of an ISO date (e.g. "May 13, 2026"). Must represent the
// SAME calendar date as its input so Google's byline pipeline can match the visible byline
// to the JSON-LD dateModified/datePublished.
function displayDate(iso, cert) {
  if (!isEnCert(cert)) return fmtDate(new Date(`${iso}T00:00:00Z`), 'long', certLocale(cert), { timeZone: 'UTC' });
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  });
}
// Used only where no single page's date applies: data/build.json, counts.json.generatedAt.
const TODAY_DISPLAY = displayDate(TODAY);
const maxDate = (a, b) => (a > b ? a : b);

// Real per-page freshness instead of stamping every page with today's date on every build:
// a sitemap where every lastmod is always today gets ignored by Google as a recrawl signal.
// Falls back to TODAY for a path with uncommitted working-tree changes (that page really is
// changing right now) or one git has no history for yet (new page, not committed).
const dateCache = new Map();
function lastCommitDate(relPath) {
  if (dateCache.has(relPath)) return dateCache.get(relPath);
  let d = '';
  try {
    const dirty = execSync(`git status --porcelain -- "${relPath}"`, { cwd: ROOT }).toString().trim();
    if (!dirty) d = execSync(`git log -1 --format=%cs -- "${relPath}"`, { cwd: ROOT }).toString().trim();
  } catch { d = ''; }
  if (!d) d = TODAY;
  dateCache.set(relPath, d);
  return d;
}

// data/published.json: slug (and slug/domain) -> first-publish date, persisted across builds
// so datePublished stops being overwritten with TODAY on every run. Seeded from git history
// on the first run after this map gains a new key; read back unchanged after that.
const PUBLISHED_PATH = path.join(ROOT, 'data', 'published.json');
const published = fs.existsSync(PUBLISHED_PATH) ? JSON.parse(fs.readFileSync(PUBLISHED_PATH, 'utf8')) : {};
let publishedDirty = false;
function firstPublishDate(key, relPath) {
  if (published[key]) return published[key];
  let d = '';
  try { d = execSync(`git log --diff-filter=A --format=%cs -- "${relPath}" | tail -1`, { cwd: ROOT }).toString().trim(); } catch { d = ''; }
  published[key] = d || TODAY;
  publishedDirty = true;
  return published[key];
}

// J1: Facebook, X, LinkedIn, Slack, iMessage, and Discord do not render SVG og:image, so every
// share of an SVG-only OG image shows a blank card. Every OG image is rendered to a same-name
// PNG alongside its SVG source; data/og-png-cache.json maps each SVG's content hash to the PNG
// already rendered from it, so an unchanged image is not re-encoded on every build.
const OG_PNG_CACHE_PATH = path.join(ROOT, 'data', 'og-png-cache.json');
const ogPngCache = fs.existsSync(OG_PNG_CACHE_PATH) ? JSON.parse(fs.readFileSync(OG_PNG_CACHE_PATH, 'utf8')) : {};
let ogPngCacheDirty = false;
async function writeOgImage(svgPath, svg) {
  fs.writeFileSync(svgPath, svg);
  const pngPath = svgPath.replace(/\.svg$/, '.png');
  const key = path.relative(ROOT, svgPath);
  const hash = crypto.createHash('sha256').update(svg).digest('hex');
  if (ogPngCache[key] === hash && fs.existsSync(pngPath)) return;
  await sharp(Buffer.from(svg)).resize(1200, 630).png().toFile(pngPath);
  ogPngCache[key] = hash;
  ogPngCacheDirty = true;
}

// D4: only claim "Last updated" when that is still true within a normal recrawl window;
// an old, untouched page reads as more honest (and less like a manipulated freshness
// signal) labeled by when it was first published instead.
function bylineHtml(modified, publishedIso, cert) {
  const ageDays = (Date.parse(TODAY) - Date.parse(modified)) / 86400000;
  const shown = ageDays <= 365 ? modified : publishedIso;
  const key = ageDays <= 365 ? 'seo.bylineUpdated' : 'seo.bylinePublished';
  return `<time datetime="${shown}">${t(key, { date: displayDate(shown, cert) }, certLang(cert))}</time>`;
}

// Site style rule (CLAUDE.md): no em-dashes or en-dashes anywhere in rendered pages.
// Sources are kept clean, but question data and FAQ text can still carry them, so every
// generated file passes through this before it is written.
function noDash(s) {
  return String(s)
    .replace(/&(?:mdash|ndash|#8212|#8211|#x2014|#x2013);/gi, '\u2014')
    .replace(/(?<=\d)[\u2013\u2014](?=\d)/g, '-')
    .replace(/\s*[\u2013\u2014]\s+(?=[A-Z][a-z])/g, '. ')
    .replace(/\s*[\u2013\u2014]\s+/g, ', ')
    .replace(/[\u2013\u2014]/g, ', ');
}

function htmlEscape(s) {
  return noDash(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Exam codes and acronyms in visible body text: Chrome Translate leaves them alone. Never use it
// in <title>, meta, attributes, aria-label or JSON-LD (plain text there).
const noTr = s => `<span translate="no">${s}</span>`;
const isAcronym = s => /^[A-Z][A-Za-z0-9&/+.-]{1,11}$/.test(s) && (s.match(/[A-Z]/g) || []).length >= 2;

function writeClean(file, text) {
  fs.writeFileSync(file, noDash(text));
}

// data/page-titles/<slug>.json: the exact <title> each live cert, domain, quiz and mix page was built
// with, keyed by path, so the SPA's setMeta() shows the same title after an in-app navigation
// (one GA4 "Page title" row per page). Decoded text, as document.title reads it.
const pageTitles = {};
function recordTitle(urlPath, html) {
  const m = /<title>([^<]*)<\/title>/.exec(html);
  if (!m) return;
  const ent = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };
  pageTitles[urlPath] = noDash(m[1].replace(/&(?:amp|lt|gt|quot|#39);/g, e => ent[e]));
}
function writeTitled(file, urlPath, html) {
  recordTitle(urlPath, html);
  writeClean(file, html);
}

// Trim a string to <= maxLen, breaking at the last whitespace before the cut.
// Drops a trailing ellipsis only if we actually trimmed mid-content.
// Trailing words a clipped snippet must not end on, per language (English is the default).
const DANGLING = {
  en: /\s+(?:and|or|but|with|the|a|an|of|to|for|in|on|at|by|so)$/i,
  fr: /\s+(?:et|ou|mais|avec|sans|le|la|les|de|des|du|à|au|aux|en|pour|par|sur|un|une|dans)$/i,
  es: /\s+(?:y|e|o|u|pero|con|sin|el|la|los|las|lo|de|del|a|al|en|para|por|sobre|un|una|unos|unas|que)$/i,
  de: /\s+(?:und|oder|aber|mit|ohne|der|die|das|den|dem|des|ein|eine|einen|einem|eines|zu|zum|zur|für|von|vom|in|im|an|am|auf|bei|aus|nach)$/i,
  sw: /\s+(?:na|au|lakini|kwa|ya|wa|za|la|cha|vya|katika|kwenye|bila)$/i,
};
function clipText(s, maxLen, lang = 'en') {
  s = String(s).trim();
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  let out = (lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\-—]+$/, '').trim();
  // Drop a dangling trailing conjunction/preposition/article so the snippet
  // doesn't read as cut off (e.g. "...instant feedback and").
  out = out.replace(DANGLING[lang] || DANGLING.en, '').trim();
  return out;
}

// EEA (EU27 + Iceland/Liechtenstein/Norway) + UK: the region set that gets a denied-by-default
// ad-consent posture. Everyone else gets ad consent granted by default (opt-in isn't required
// there); analytics stays denied by default everywhere until Accept.
const EEA_UK_REGIONS = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB'];

// Consent Mode v2 + gtag head block shared by every generated page (cert/domain/coming-soon).
// index.html, privacy/index.html, and cpa/index.html carry their own hand-maintained copy of
// this same block (build:seo does not touch those files), keep them in sync by hand. See
// CLAUDE.md "Analytics consent" before changing this.
// Google AdSense (publisher ca-pub-5405093928791492, added 2026-12-22 at the owner's request).
// Loaded after the Consent Mode defaults above, so AdSense reads the same region split.
// Left off embed pages (iframes on other people's sites). Keep the hand pages in step.
// ownerGateJs is the one inline loader for gtag.js and AdSense (CLAUDE.md "Owner switch (GA4)"); the hand pages carry a copy of its output.
const OWNER_GATE_LIVE = /^(www\.)?quizbuffet\.com$/;
// The tags load after the page's load event, when the browser is idle (owner "make it light" notes 2026-12-28): 400 KB of
// gtag.js + AdSense no longer compete with the page on slow phones. gtag() calls before that queue in dataLayer.
// gtag.js itself waits for the first trusted pointer, key, touch or wheel input of the tab session (sessionStorage qb_real_input,
// the same key watchRealInput.js uses; owner 2026-12-28): bots that only load pages are never counted. AdSense is not gated.
function ownerGateJs({ ads = true } = {}) {
  const adsJs = ads ? "if(h)add('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5405093928791492',1);" : '';
  return "(function(){var o=false,h=" + OWNER_GATE_LIVE + ".test(location.hostname),l=h;try{var p=new URLSearchParams(location.search);if(p.has('owner-gradi-7429')){if(p.get('owner-gradi-7429')==='off'){localStorage.removeItem('qb_owner');}else{localStorage.setItem('qb_owner','1');}}o=localStorage.getItem('qb_owner')==='1';if(!h&&localStorage.getItem('ga-local')==='1')l=true;}catch(e){}if(o||!l){window['ga-disable-G-YRKFB3WT9C']=true;return;}function add(u,c){var g=document.createElement('script');g.async=true;if(c)g.crossOrigin='anonymous';g.src=u;document.head.appendChild(g);}var g=false,k='qb_real_input',v=['pointerdown','keydown','touchstart','wheel'],w={capture:true,passive:true},r=false;try{r=sessionStorage.getItem(k)==='1';}catch(e){}function ga(){if(g)return;g=true;add('https://www.googletagmanager.com/gtag/js?id=G-YRKFB3WT9C');}function soon(f){function i(){(window.requestIdleCallback||function(x){setTimeout(x,200);})(f,{timeout:3000});}if(document.readyState==='complete')i();else addEventListener('load',i);}function hit(e){if(!e.isTrusted)return;v.forEach(function(n){removeEventListener(n,hit,w);});try{sessionStorage.setItem(k,'1');}catch(x){}soon(ga);}soon(function(){" + adsJs + "if(r)ga();});if(!r)v.forEach(function(n){addEventListener(n,hit,w);});})();";
}

function buildConsentGtagBlock({ ads = true } = {}) {
  return `<!-- Google tag (gtag.js) with Consent Mode v2, ad consent region-split (EEA/UK denied until Accept, granted by default elsewhere); analytics and ad consent denied in the EEA/UK until Accept, granted by default elsewhere. Do not revert to a bare config: see CLAUDE.md "Analytics consent". -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      functionality_storage: 'denied',
      personalization_storage: 'denied',
      security_storage: 'granted',
      region: ${JSON.stringify(EEA_UK_REGIONS)},
      wait_for_update: 500
    });
    gtag('consent', 'default', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted',
      functionality_storage: 'denied',
      personalization_storage: 'denied',
      security_storage: 'granted',
      wait_for_update: 500
    });
    try{
      if(localStorage.getItem('qb_consent')==='granted'){
        gtag('consent','update',{analytics_storage:'granted', ad_storage:'granted', ad_user_data:'granted'});
      }
    }catch(e){}
  </script>
  <script>
    // Keep automated browsers out of GA4: headless/automation (navigator.webdriver),
    // Lighthouse runs, self-identified crawlers, and user agents no real browser sends (empty or
    // not starting with "Mozilla/5.0 ("; GA4 shows these as an empty browser name). Uses GA's official per-property opt-out.
    try{var u=navigator.userAgent||'';if(navigator.webdriver||!/^Mozilla\\/5\\.0 \\(/.test(u)||/HeadlessChrome|Lighthouse|bot|crawl|spider|slurp|PhantomJS/i.test(u)){window['ga-disable-G-YRKFB3WT9C']=true;}}catch(e){}
  </script>
  <script>
    // Owner switch and live-host gate (CLAUDE.md "Owner switch (GA4)"): ?owner-gradi-7429 stores qb_owner=1 in this browser, ?owner-gradi-7429=off removes it.
    // gtag.js (and AdSense) are added only when the flag is absent and the host is quizbuffet.com or www; localStorage ga-local=1 lets a local test load GA4 (never AdSense).
    ${ownerGateJs({ ads })}
  </script>
  <script>
    gtag('js', new Date());
    gtag('config', 'G-YRKFB3WT9C', { send_page_view: false });
  </script>`;
}

function loadDomainQuestions(certSlug, domainSlug) {
  const p = path.join(ROOT, 'data', 'certifications', certSlug, `${domainSlug}.json`);
  if (!fs.existsSync(p)) return [];
  try {
    const d = JSON.parse(fs.readFileSync(p, 'utf8'));
    return d.questions || [];
  } catch { return []; }
}

// Wikipedia entity URLs for known vendors: lets AI link your pages to canonical entities
const VENDOR_ENTITIES = {
  'CompTIA': 'https://en.wikipedia.org/wiki/CompTIA',
  'Cisco':   'https://en.wikipedia.org/wiki/Cisco',
  'AWS':     'https://en.wikipedia.org/wiki/Amazon_Web_Services',
  'Microsoft': 'https://en.wikipedia.org/wiki/Microsoft',
  'ISC2':    'https://en.wikipedia.org/wiki/(ISC)%C2%B2',
  'PeopleCert': 'https://en.wikipedia.org/wiki/PeopleCert',
  'OSHA':    'https://en.wikipedia.org/wiki/Occupational_Safety_and_Health_Administration',
  'AWS / OSHA': 'https://en.wikipedia.org/wiki/Occupational_Safety_and_Health_Administration',
  'FAA':     'https://en.wikipedia.org/wiki/Federal_Aviation_Administration',
  'NREMT':   'https://en.wikipedia.org/wiki/National_Registry_of_Emergency_Medical_Technicians',
  'NASM':    'https://en.wikipedia.org/wiki/National_Academy_of_Sports_Medicine',
  'PMI':     'https://en.wikipedia.org/wiki/Project_Management_Institute',
  'Intuit':  'https://en.wikipedia.org/wiki/Intuit',
  'American Heart Association': 'https://en.wikipedia.org/wiki/American_Heart_Association',
};

// Trim a verbose explanation down to the first sentence, what AI prefers to quote
function trimToFirstSentence(text, maxLen = 280) {
  const t = String(text).trim();
  const m = t.match(/^([^.!?]+[.!?])\s/);
  let out = m ? m[1] : t;
  if (out.length > maxLen) out = out.slice(0, maxLen).replace(/\s\S*$/, '') + '…';
  return out;
}

// G2: 8-question mixed-difficulty sample instead of 3 easy-only, so domain pages carry
// real, varied content beyond the two identical filler sentences every page used to share.
// Falls back gracefully (fills from whatever's left) when a domain lacks a full bucket.
function pickMixedSample(questions, target = 8) {
  const buckets = { easy: 2, medium: 3, 'medium-hard': 2, hard: 1 };
  const byDiff = {};
  for (const q of questions) (byDiff[q.difficulty] ||= []).push(q);
  const used = new Set();
  const picked = [];
  for (const [diff, n] of Object.entries(buckets)) {
    for (const q of (byDiff[diff] || []).slice(0, n)) { picked.push(q); used.add(q.id); }
  }
  if (picked.length < target) {
    for (const q of questions) {
      if (picked.length >= target) break;
      if (!used.has(q.id)) { picked.push(q); used.add(q.id); }
    }
  }
  return picked.slice(0, Math.min(target, questions.length));
}

// G3: "Key terms in this domain" block, sourced entirely from data the site already has
// (js/data/services/<slug>.js, the same concept list used by the cert page's Service Match
// drill) — no new content authored. Only 42 of 51 certs have a services file; domains on the
// rest simply render no block (see the `services.length` guard at the call site).
// Generic words excluded here would otherwise "match" almost every entry in an AWS-style
// services file (nearly every description mentions "cloud"/"data"/"aws"), swamping the
// genuinely discriminating words with noise.
const STOPWORDS = new Set(['and', 'the', 'for', 'with', 'of', 'to', 'in', 'on', 'a', 'an', 'aws', 'amazon', 'cloud', 'data', 'service', 'services', 'your', 'you']);

async function loadServices(certSlug) {
  const svcPath = path.join(ROOT, 'js', 'data', 'services', `${certSlug}.js`);
  if (!fs.existsSync(svcPath)) return [];
  const mod = await import(pathToFileURL(svcPath).href);
  return mod.services || [];
}

async function loadAcronyms(certSlug) {
  const p = path.join(ROOT, 'js', 'data', 'acronyms', `${certSlug}.js`);
  if (!fs.existsSync(p)) return [];
  const mod = await import(pathToFileURL(p).href);
  return mod.acronyms || [];
}

function domainSearchWords(domain, questions) {
  const words = new Set();
  for (const w of domain.name.toLowerCase().split(/\W+/)) {
    if (w.length > 3 && !STOPWORDS.has(w)) words.add(w);
  }
  const keywordCounts = {};
  for (const q of questions) {
    if (!q.keyword) continue;
    for (const w of q.keyword.toLowerCase().split(/\W+/)) {
      if (w.length > 3 && !STOPWORDS.has(w)) keywordCounts[w] = (keywordCounts[w] || 0) + 1;
    }
  }
  Object.entries(keywordCounts).sort((a, b) => b[1] - a[1]).slice(0, 15).forEach(([w]) => words.add(w));
  return words;
}

function pickKeyTerms(services, searchWords, max = 10) {
  const scored = services.map(s => {
    const hay = `${s.a} ${s.d}`.toLowerCase();
    let score = 0;
    for (const w of searchWords) if (hay.includes(w)) score++;
    return { s, score };
  }).filter(x => x.score > 0);
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, max).map(x => x.s);
}

function pickFaqQuestions(cert, max = 12) {
  // Prefer hand-written, search-intent FAQs (real "People also ask" style questions)
  // when the cert defines them. These render visibly AND seed the FAQPage schema.
  if (Array.isArray(cert.faq) && cert.faq.length) {
    return cert.faq.filter(f => f && f.q && f.a).slice(0, max).map(f => ({ question: f.q, answer: f.a }));
  }
  // Fallback: seed a few easy exam questions per domain (schema only, not rendered).
  const faq = [];
  const perDomain = Math.max(1, Math.ceil(max / cert.domains.length));
  for (const dom of cert.domains) {
    const qs = loadDomainQuestions(cert.slug, dom.slug).filter(q => q.difficulty === 'easy');
    for (let i = 0; i < perDomain && i < qs.length && faq.length < max; i++) {
      const q = qs[i];
      const correct = (q.answers || []).find(a => a.id === q.correct);
      const correctText = correct?.text || '';
      const explanation = q.explanations?.[q.correct] || '';
      const answer = trimToFirstSentence(correctText || explanation);
      if (q.text && answer) {
        faq.push({ question: q.text, answer });
      }
    }
  }
  return faq;
}

// Real glyph widths aren't available in this pipeline (no DOM, no font metrics), so line
// length is approximated by character count: bold Nunito at these sizes averages close to
// 0.55em per character. Greedy-fills each line up to maxCharsPerLine, wrapping to as many
// lines as the text needs (there is no hardcoded 2-line ceiling, so an unusually long name
// degrades to 3+ short lines instead of silently overflowing the canvas).
function wrapOgTitle(text, maxCharsPerLine) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (test.length > maxCharsPerLine && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// Site-wide OG image for the hand-built pages (home, about, privacy). Rendered on every
// build so the cert and question counts stay current.
function buildSiteOgSvg(certCount, questionCount) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#1d2a4d"/>
  <text x="60" y="170" font-family="Nunito, system-ui, sans-serif" font-size="56" fill="#ffd24a" font-weight="700">QuizBuffet</text>
  <text x="60" y="290" font-family="Nunito, system-ui, sans-serif" font-size="76" fill="#ffffff" font-weight="700">Free Certification</text>
  <text x="60" y="375" font-family="Nunito, system-ui, sans-serif" font-size="76" fill="#ffffff" font-weight="700">Practice Tests</text>
  <text x="60" y="470" font-family="Nunito, system-ui, sans-serif" font-size="40" fill="#ffffff" opacity="0.85">${certCount} certifications · ${questionCount.toLocaleString()} questions</text>
  <text x="60" y="560" font-family="Nunito, system-ui, sans-serif" font-size="30" fill="#ffffff" opacity="0.75">Instant feedback · Explanations · No signup</text>
</svg>`;
}

function buildOgSvg(cert) {
  // Per-cert card design: a cert that sets ogCard in its metadata gets that design for its
  // own card and its domain cards (see buildDomainOgSvg). Every other cert falls through.
  if (cert.ogCard === 'stars-and-stripes') {
    return starsAndStripesOgSvg({
      brand: 'QuizBuffet', titleLines: [cert.ogTitle || cert.name], titleSize: 92, sub: cert.ogSub || cert.code,
      line: t('og.certLine', {}, certLang(cert)), foot: t('og.certSub', {}, certLang(cert)),
    });
  }
  // Simple text-on-color OG image, 1200x630
  const palette = {
    'comptia-security-plus':   '#0b6e4f',
    'comptia-network-plus':    '#1f4287',
    'comptia-cloud-plus':      '#2b6cb0',
    'comptia-cysa-plus':       '#9c1d1d',
    'comptia-pentest-plus':    '#7a1f1f',
    'comptia-a-plus-core-1':   '#5b3a8c',
    'comptia-a-plus-core-2':   '#5b3a8c',
    'comptia-itf-plus':        '#8a4a00',
    'comptia-data-plus':       '#a83b5b',
  };
  const bg = palette[cert.slug] || '#333333';
  // Long cert names ("Certified Information Systems Security Professional") overflow the
  // canvas at the full 92px size, so anything past a one-line budget drops to a smaller
  // size and wraps. Layout below it (code, "Free Practice Test") shifts down to match.
  const fitsBig = cert.name.length <= 22;
  const fontSize = fitsBig ? 92 : 64;
  const titleLines = fitsBig ? [cert.name] : wrapOgTitle(cert.name, 31);
  const lineGap = Math.round(fontSize * 0.83);
  const titleStartY = titleLines.length > 1 ? 270 : 320;
  const titleSvg = titleLines.map((line, i) =>
    `<text x="60" y="${titleStartY + i * lineGap}" font-family="Nunito, system-ui, sans-serif" font-size="${fontSize}" fill="#ffffff" font-weight="700">${htmlEscape(line)}</text>`
  ).join('\n  ');
  const codeY = titleStartY + (titleLines.length - 1) * lineGap + 80;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${bg}"/>
  <text x="60" y="180" font-family="Nunito, system-ui, sans-serif" font-size="48" fill="#ffffff" font-weight="600" opacity="0.85">QuizBuffet</text>
  ${titleSvg}
  <text x="60" y="${codeY}" font-family="Nunito, system-ui, sans-serif" font-size="48" fill="#ffffff" opacity="0.85">${htmlEscape(cert.code)}</text>
  <text x="60" y="540" font-family="Nunito, system-ui, sans-serif" font-size="40" fill="#ffffff" opacity="0.95" font-weight="600">${htmlEscape(t('og.certLine', {}, certLang(cert)))}</text>
  <text x="60" y="590" font-family="Nunito, system-ui, sans-serif" font-size="28" fill="#ffffff" opacity="0.8">${htmlEscape(t('og.certSub', {}, certLang(cert)))}</text>
</svg>`;
}

// Salary data per cert: { collar, salary: { low, mid, high, currency }, notes, lastUpdated, sources }
const SALARIES = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'salaries.json'), 'utf8')); }
  catch { return {}; }
})();

function fmtUsd(n) { return '$' + Math.round(n / 1000) + 'k'; }

// First-draft long-form prose for a cert. Author can override any field by
// setting cert.guide.<field> on the cert metadata. Otherwise we auto-generate
// from cert metadata + salary data so every cert page has unique substantive
// long-form content (article-style: eligible for informational queries and
// the byline-date pipeline).
function buildCertGuideSections(cert) {
  const g = cert.guide || {};
  const year = new Date().getFullYear();
  const sortedDomains = [...cert.domains].sort((a, b) => (b.weight || 0) - (a.weight || 0));
  const heaviest = sortedDomains[0];
  const lightest = sortedDomains[sortedDomains.length - 1];
  const sal = SALARIES[cert.slug];
  const T = (key, vars) => t(key, vars, certLang(cert));
  const N = n => numFor(cert, n);
  const P = n => pctFor(cert, n);

  const whyItMatters = g.whyItMatters || T(heaviest ? 'guide.why' : 'guide.whyNoHeaviest', {
    name: cert.name, vendor: cert.vendor, year, code: cert.code, domains: N(cert.domains.length), heaviest: heaviest?.name,
  });

  const whoShouldTake = g.whoShouldTake || (
    `${T('guide.whoLead', { code: cert.code, vendor: cert.vendor })} ` +
    `${cert.tagline ? `${T('guide.whoInShort', { tagline: cert.tagline.replace(/\.$/, '') })} ` : ''}` +
    T('guide.whoBody', { code: cert.code })
  );

  const examStructure = g.examStructure || (
    `${T('guide.examLead', { name: cert.name, domains: N(cert.domains.length), vendor: cert.vendor, heaviest: heaviest.name, pct: P(heaviest.weight) })} ` +
    `${lightest && lightest !== heaviest ? `${T('guide.examLightest', { lightest: lightest.name, pct: P(lightest.weight) })} ` : ''}` +
    `${cert.details ? `${T('guide.examDetails', { details: cert.details })} ` : ''}` +
    T('guide.examOutro')
  );

  const studyPlan = g.studyPlan || T('guide.plan', { code: cert.code });
  const studyPlanSteps = g.studyPlanSteps || [
    T('guide.planStep1', { vendor: cert.vendor, code: cert.code }),
    T('guide.planStep2'),
    T('guide.planStep3'),
    T('guide.planStep4'),
  ];

  const salarySource = sal?.sources?.length
    ? ` <span class="cert-salary-source">${T(sal.lastUpdated ? 'guide.careerSource' : 'guide.careerSourceNoYear', { sources: htmlEscape(sal.sources.join(', ')), year: sal.lastUpdated?.slice(0, 4) })}</span>`
    : '';
  const career = (g.career ? g.career + salarySource : null) || (sal ? (
    `${T('guide.careerLead', { code: cert.code, low: fmtUsd(sal.salary.low), high: fmtUsd(sal.salary.high), mid: fmtUsd(sal.salary.mid) })} ` +
    `${sal.notes ? sal.notes + ' ' : ''}` +
    T('guide.careerOutro', { code: cert.code }) +
    salarySource
  ) : T('guide.careerNoSalary', { code: cert.code, vendor: cert.vendor }));

  const pitfalls = g.pitfalls || T('guide.pitfalls', { code: cert.code, heaviest: heaviest.name });

  return {
    whyItMatters, whoShouldTake, examStructure,
    studyPlan, studyPlanSteps,
    career, pitfalls,
  };
}

function buildCertGuideHtml(cert) {
  const s = buildCertGuideSections(cert);
  const slug = cert.slug;
  const T = (key, vars) => t(key, vars, certLang(cert));
  const code = htmlEscape(cert.code);
  // A heading set in cert.guide (title, subtitle, whyTitle, whoTitle, examTitle, planTitle,
  // careerTitle, pitfallsTitle) replaces the certification-worded default, for banks that are
  // not a professional credential (a civics test has no "career outcomes and salary").
  const H = (key, vars) => (cert.guide?.[key] ? htmlEscape(cert.guide[key]) : T(`guide.${key}`, vars));
  return `
    <section class="cert-guide">
      <header class="cert-guide-header">
        <h2 class="cert-section-title">${H('title', { code })}</h2>
        <p class="cert-guide-subtitle">${H('subtitle', { name: htmlEscape(cert.name) })}</p>
      </header>

      <h3 id="${slug}-why-it-matters">${H('whyTitle', { code, year: new Date().getFullYear() })}</h3>
      <p>${s.whyItMatters}</p>

      <h3 id="${slug}-who-should-take">${H('whoTitle', { code })}</h3>
      <p>${s.whoShouldTake}</p>

      <h3 id="${slug}-exam-structure">${H('examTitle')}</h3>
      <p>${s.examStructure}</p>

      <h3 id="${slug}-study-plan">${H('planTitle')}</h3>
      <p>${s.studyPlan}</p>
      <ol class="cert-guide-steps">
        ${s.studyPlanSteps.map(step => `<li>${step}</li>`).join('\n        ')}
      </ol>

      <h3 id="${slug}-career">${H('careerTitle')}</h3>
      <p>${s.career}</p>

      <h3 id="${slug}-pitfalls">${H('pitfallsTitle')}</h3>
      <p>${s.pitfalls}</p>
    </section>`;
}

// Visible FAQ block. Only rendered for certs that hand-author real search-intent
// questions (cert.faq); seeds the same content shown in the FAQPage JSON-LD so the
// page can earn "People also ask" placements. `faq` is the [{question, answer}] list.
function buildFaqHtml(cert, faq) {
  if (!faq.length) return '';
  const items = faq.map(item => `
        <div class="cert-faq-item">
          <h3>${htmlEscape(item.question)}</h3>
          <p>${htmlEscape(item.answer)}</p>
        </div>`).join('');
  return `
      <section class="cert-faq">
        <h2 class="cert-section-title">${t('seo.cert.faqTitle', { code: noTr(htmlEscape(cert.code)) }, certLang(cert))}</h2>${items}
      </section>`;
}

// "Roadmaps with this test": links to every /roadmap/<path>/ that holds this cert.
function roadmapLinksHtml(cert) {
  const paths = ROADMAP_PATHS_BY_CERT.get(cert.slug) || [];
  if (!paths.length) return '';
  const lang = certLang(cert);
  return `<p class="cert-roadmaps">${t('roadmap.certOnPaths', {}, lang)} ${paths.map(p => `<a href="/roadmap/${p}/">${htmlEscape(pathName(p, lang))}</a>`).join(', ')}</p>`;
}

// Sister-site line (js/data/sisterLinks.js): one plain link to a matching DOTDecoded page, for example.
function sisterLinkHtml(cert) {
  const s = sisterLinks[cert.slug];
  if (!s) return '';
  const lang = certLang(cert);
  return `<p class="cert-sister">${htmlEscape(t(s.line, {}, lang))} <a href="${htmlEscape(`${s.url}?${SISTER_UTM}`)}">${htmlEscape(t(s.link, {}, lang))}</a></p>`;
}

function buildCertHtml(cert, { acronyms = [], services = [] } = {}) {
  // Acronym page (scripts/build-acronym-pages.mjs): the static list stops after a preview and links it.
  const acroLink = acronymLinkHtml(cert, acronyms, htmlEscape);
  const T = (key, vars) => t(key, vars, certLang(cert));
  const N = n => numFor(cert, n);
  const P = n => pctFor(cert, n);
  // Count questions per domain
  let total = 0;
  const banks = new Map();
  const domainData = cert.domains.map(dom => {
    const qs = loadDomainQuestions(cert.slug, dom.slug);
    banks.set(dom.slug, qs);
    total += qs.length;
    return { ...dom, count: qs.length };
  });
  // Sample questions for the cert page: never one its domain page already shows (pickMixedSample).
  const samples = pickCertSamples(cert, banks, new Map([...banks].map(([slug, qs]) => [slug, new Set(pickMixedSample(qs, 8).map(q => q.id))])));

  // D1/D2: real per-page freshness. modified = last commit touching either the question
  // data or the metadata file; published = first-publish date, persisted in published.json.
  const metaRelPath = `js/data/certifications/${cert.slug}.js`;
  const modified = maxDate(maxDate(lastCommitDate(`data/certifications/${cert.slug}`), lastCommitDate(metaRelPath)), DATED_SWITCH.get(cert.slug) || '');
  const publishedDate = firstPublishDate(cert.slug, metaRelPath);
  // Exam version badge: the code, "Updated <month year>" from the bank's own git date (the same
  // date as the sitemap lastmod of its pages, never the build day) and any announced version change.
  const examBadge = examBadgeHtml({ ...cert, bankDate: lastCommitDate(`data/certifications/${cert.slug}`) },
    { lang: certLang(cert), locale: isEnCert(cert) ? 'en' : certLocale(cert), today: BUILD_DATE });
  // Test groups: "Pick your version" links to the other live members ('' for a test with no group).
  const groupPick = versionPickerHtml(cert, certifications, { lang: certLang(cert) });

  // Registered certs with zero questions are scaffolds, not real pages, noindex so
  // Google doesn't flag them as "Crawled - currently not indexed". noindex clears
  // automatically once any domain ships with questions.
  const robotsMeta = total === 0
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const faq = pickFaqQuestions(cert);
  // F3: pickRelatedLive was already built for coming-soon pages; wire it up here too so live
  // cert pages cross-link to 3 other live certs in the same category (cheap internal authority).
  const related = pickRelatedLive(cert, certifications.filter(c => c.slug !== cert.slug), 3);
  const url = `${SITE}/${cert.slug}/`;
  const ogImage = `${SITE}/icons/og/${cert.slug}.png`;
  const shortName = cert.name.replace(/^AWS Certified |^Microsoft |^CompTIA |^Cisco /i, '').replace(/–|—/g, '-').trim();
  // Search Console: searchers use the cert name plus "practice test"/"practice exam", almost
  // never the raw exam code (under 5% of queries), leading titles with the code was rejected
  // by Google on most pages (it substitutes its own title from the H1 instead). seoName lets a
  // cert override cert.name when it's long or reads unnaturally as a title lead.
  const seoName = cert.seoName || cert.name;
  // Drop the "(code)" parenthetical when it's already inside seoName (the string the title
  // actually uses) — e.g. CISSP's seoName "CISSP (ISC2)" already contains "CISSP", so a
  // trailing "(CISSP)" would just duplicate it. Checking cert.name here (rather than seoName)
  // was the original bug: cert.name is the long-form name, which never contains the code.
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const codeTag = norm(seoName).includes(norm(cert.code)) ? '' : ` (${htmlEscape(cert.code)})`;
  // Title tiers: never let clipText cut into "Practice Test". Try the full form, then drop
  // the code, then the count, then fall back to the exam code as the lead.
  // Tiers are measured on the final string of the cert's language.
  const titleLeadName = T('seo.cert.titleBare', { name: seoName }).length <= 60 ? seoName : cert.code;
  const tl = { name: titleLeadName, total: N(total), code: htmlEscape(cert.code) };
  // With a current bank the year tiers come first; the 60-character cap still wins.
  const year = total > 0 ? yearFor(cert) : '';
  const ty = { ...tl, year };
  const yearTiers = year
    ? [T(codeTag ? 'seo.cert.titleYearFull' : 'seo.cert.titleYearCount', ty),
       T('seo.cert.titleYearCount', ty),
       ...(codeTag ? [T('seo.cert.titleYearCode', ty)] : []),
       T('seo.cert.titleYearFree', ty),
       T('seo.cert.titleYearBare', ty)]
    : [];
  const titleTiers = total > 0
    ? [T(codeTag ? 'seo.cert.titleFull' : 'seo.cert.titleCount', tl),
       T('seo.cert.titleCount', tl),
       T('seo.cert.titleFree', tl),
       T('seo.cert.titleShort', tl),
       T('seo.cert.titleBare', tl)]
    : [T('seo.cert.titleSoon', tl), T('seo.cert.titleBare', tl)];
  // baseTitle (no year) names the page in JSON-LD; fullTitle is the <title> and og/twitter title.
  const baseTitle = cert.seoTitle
    ? clipText(fillSeoTitle(cert.seoTitle, ''), 60)
    : clipText(titleTiers.find(t => t.length <= 60) || titleTiers[titleTiers.length - 1], 60);
  const fullTitle = cert.seoTitle
    ? clipText(pickSeoTitle(cert, year), 60)
    : (yearTiers.find(t => t.length <= 60) || baseTitle);
  const certTitleYear = year && fullTitle !== baseTitle && fullTitle.includes(year) ? year : '';
  const desc = total > 0
    ? clipText(squash(cert, cert.seoDescription || T('seo.cert.desc', { name: seoName, total: N(total), domains: N(cert.domains.length), code: cert.code })), 155, certLang(cert))
    : clipText(squash(cert, T('seo.cert.descSoon', { name: seoName, domains: N(cert.domains.length) })), 155, certLang(cert));

  // JSON-LD: WebPage + Course + FAQPage + Breadcrumb
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': T('common.home'), 'item': `${SITE}/` },
          { '@type': 'ListItem', 'position': 2, 'name': T('seo.crumbCert', { name: cert.name }), 'item': url },
        ],
      },
      {
        '@type': 'Course',
        'name': baseTitle,
        'courseCode': cert.code,
        'description': cert.about || desc,
        'url': url,
        'inLanguage': inLanguageFor(cert),
        'dateModified': modified,
        'educationalCredentialAwarded': cert.name,
        'learningResourceType': T('seo.cert.ldType'),
        'isAccessibleForFree': true,
        'teaches': cert.domains.map(d => d.name),
        'provider': ORG,
        'hasCourseInstance': {
          '@type': 'CourseInstance',
          'courseMode': 'online',
          'courseWorkload': `PT${Math.max(1, Math.round(total / 60))}H`,
        },
        'about': [
          ...(VENDOR_ENTITIES[cert.vendor] ? [{
            '@type': 'Organization',
            'name': cert.vendor,
            'sameAs': VENDOR_ENTITIES[cert.vendor],
          }] : []),
          ...cert.domains.map(d => ({ '@type': 'Thing', 'name': d.name })),
        ],
        // hasPart links each domain quiz as a component of this Course, explicit
        // hierarchy that helps Google decide which sub-pages to surface as sitelinks.
        'hasPart': domainData.filter(d => d.count > 0).map(d => ({
          '@type': 'Quiz',
          'name': T('seo.cert.ldPart', { code: cert.code, domain: d.name }),
          'url': `${SITE}/${cert.slug}/${d.slug}/`,
          'numberOfItems': d.count,
          'isAccessibleForFree': true,
        })),
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
      },
      ...(samples.length ? [certSamplesLd({ cert, samples, T, url: `${SITE}/${cert.slug}/`, inLanguage: inLanguageFor(cert) })] : []),
      ...(faq.length ? [{
        '@type': 'FAQPage',
        'mainEntity': faq.map(item => ({
          '@type': 'Question',
          'name': item.question,
          'acceptedAnswer': { '@type': 'Answer', 'text': item.answer },
        })),
      }] : []),
      {
        '@type': 'Article',
        'headline': T('seo.cert.ldHeadline', { code: cert.code }),
        'description': desc,
        'url': url,
        'datePublished': publishedDate,
        'dateModified': modified,
        'inLanguage': inLanguageFor(cert),
        'image': ogImage,
        'author': ORG,
        'publisher': { ...ORG, 'logo': { '@type': 'ImageObject', 'url': `${SITE}/favicon-96x96.png` } },
        'mainEntityOfPage': { '@type': 'WebPage', '@id': url },
      },
    ],
  };

  // Static SEO content (visible to crawlers; hidden by CSS once JS loads)
  const domainListHtml = domainData.map(d => {
    const num = d.number ? `${d.number} ` : '';
    const name = htmlEscape(num + d.name);
    const w = examWeight(cert, d);
    const key = d.count && w ? 'seo.cert.domainItemBoth' : d.count ? 'seo.cert.domainItemCount' : w ? 'seo.cert.domainItemWeight' : '';
    const item = key ? T(key, { name, count: N(d.count), pct: P(w) }) : `<strong>${name}</strong>`;
    return `<li><a href="/${cert.slug}/${d.slug}/">${item}</a></li>`;
  }).join('\n          ');

  // Inject Udemy affiliates alongside whatever each cert defines in its metadata.
  // cert.udemyCourseUrl → primary "Top-rated" course.
  // cert.extraUdemyCourses → additional courses (e.g. domain-specific). Both auto-wrapped in trk link.
  const udemyAffs = [{
    label: cert.udemyCourseUrl
      ? T('common.udemyTopRated', { code: cert.code })
      : T('common.udemyCourses', { name: cert.name.replace(/\s*\([^)]*\)$/, '') }), // same label as udemyCourseLink.js
    url: udemyForCert(cert),
  }];
  (cert.extraUdemyCourses || []).filter(c => c && c.url && c.label).forEach(c => {
    udemyAffs.push({ label: c.label, url: udemyDeepLink(c.url) });
  });
  // Optional hands-on lab link (cert.studyNextLab), same order as affiliateLinksHTML.js.
  if (cert.studyNextLab && cert.studyNextLab.url && cert.studyNextLab.label) udemyAffs.push(cert.studyNextLab);
  const affiliateHtml = [...udemyAffs, ...(cert.affiliates || []).filter(a => a.url)].map(a =>
    `<li><a href="${htmlEscape(a.url)}" rel="nofollow sponsored">${htmlEscape(a.label)}</a></li>`
  ).join('\n          ');

  return `<!DOCTYPE html>
<html lang="${htmlLangFor(cert)}"${yearMark(certTitleYear)}>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${htmlEscape(fullTitle)}</title>
  <meta name="description" content="${htmlEscape(desc)}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="${robotsMeta}">

  <meta property="og:type"        content="website">
  <meta property="og:site_name"   content="QuizBuffet">
  <meta property="og:title"       content="${htmlEscape(fullTitle)}">
  <meta property="og:description" content="${htmlEscape(desc)}">
  <meta property="og:image"       content="${ogImage}">
  <meta property="og:image:width"  content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:type"   content="image/png">
  <meta property="og:url"         content="${url}">${ogLocaleMeta(cert)}

  <meta name="twitter:card"        content="summary_large_image">
  <meta name="twitter:title"       content="${htmlEscape(fullTitle)}">
  <meta name="twitter:description" content="${htmlEscape(desc)}">
  <meta name="twitter:image"       content="${ogImage}">

  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" title="LLM-friendly index" href="/llms.txt">
  <link rel="alternate" type="text/markdown" title="LLM full content" href="/llms-full.txt">
  <link rel="alternate" type="application/rss+xml" title="QuizBuffet, new certs and updates" href="/feed.xml">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/android-icon-192x192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon-180x180.png">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="manifest" href="/manifest.json">
  <meta name="apple-mobile-web-app-title" content="QuizBuffet">
  <meta name="msapplication-TileColor" content="#ffffff">
  <meta name="msapplication-TileImage" content="/ms-icon-144x144.png">
  <meta name="msapplication-config" content="/browserconfig.xml">
  <meta name="theme-color" content="#333333">

  <!-- J11: does NOT add classList.add('js') here (unlike the coming-soon template). Doing
       so immediately would trip css/style.css's html.js #seo-static{display:none} before
       #app has anything real to show, hiding this page's fast, real, always-present static
       content in favor of a blank gap while the SPA's JS boots. The page's init script adds
       the 'js' class itself, right after its first real content write to #app, so the
       handoff from static to interactive happens in one step with nothing hidden early. -->
  <script>try{${LOW_DATA_JS}${THEME_HEAD_JS}var c=localStorage.getItem('qb_color')||'white';document.documentElement.dataset.color=c;var cur=localStorage.getItem('qb_cursor')||'pencil';document.documentElement.dataset.cursor=cur;}catch(e){}</script>

  ${buildConsentGtagBlock()}

  <!-- Preload the woff2 files we use above the fold so they're ready before paint and don't cause font-swap CLS. -->
  <!-- No Google Fonts stylesheet here: the faces are declared inline (FONT_FACES), see the comment on it. -->
  <link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/playfair-400i-latin.woff2">
  <link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/playfair-600-latin.woff2">
  <!-- IM Fell English SC: the SPA cert shell injects <h2 class="section-title" id="domains-label">Exam Domains</h2>
       at runtime (js/app.js SHELLS.cert), and [data-color="buffet"] .section-title / .domain-weight style it, so
       cert pages keep the family (declared in FONT_FACES; a face is only downloaded when text uses it).
       Verified against the live runtime DOM of /comptia-security-plus/ on 2026-09-06, not static grep. -->
  ${FONT_FACES}
  <link rel="preload" as="style" href="/css/style.min.css" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="/css/style.min.css"></noscript>
  <!-- The hero's right panel needs the exam facts in this lazy file, and the SPA waits for it
       before it first draws the hero (so the panel never pops in); fetch it beside app.js. -->
  <link rel="modulepreload" href="/js/data/certifications/full/${cert.slug}.js">
  <!-- #app stays hidden until the SPA's init has drawn real content and added html.js (same task),
       so the empty route shell (painted while init awaits its data) never pushes the static page
       down: the static copy is swapped for the app in one step (CLS up to 0.85 on domain pages). -->
  <style>
    #app{min-height:100vh}#app:empty{min-height:0}html:not(.js) #app{display:none}html.js #seo-static{display:none}
    #nav{min-height:97px}
    #cs-marquee{min-height:62px}
    #hero{min-height:360px}
    #featured{min-height:240px}
    #total-badge{min-height:120px}
    @media (max-width:720px){#nav{min-height:97px}#hero{min-height:280px}#total-badge{min-height:140px}}
    @media (max-width:559px){#nav{min-height:99px}}
    body::before,body::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:-1}
    body::before{background-image:radial-gradient(circle,rgba(0,0,0,0.09) 1px,transparent 1px);background-size:44px 44px}
    body::after{background-image:radial-gradient(circle,rgba(0,0,0,0.06) 1px,transparent 1px);background-size:66px 66px;background-position:22px 22px}
    @keyframes bg-pulse-a{0%,100%{opacity:.4}50%{opacity:1}}
    @keyframes bg-pulse-b{0%,100%{opacity:1}50%{opacity:.2}}
  </style>
  <!-- AdSense disabled until a real ca-pub client is wired up. To re-enable: restore the script tag here AND in index.html, uncomment the push() in js/components/ad/renderAd.js. -->

  <script type="application/ld+json" id="json-ld">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a href="#main-content" class="skip-link">${T('seo.skip')}</a>
  <noscript>
    <div style="background:#1c1c1c;color:#fff;padding:12px 18px;text-align:center;font:14px/1.5 Nunito,system-ui,sans-serif">
      ${T('seo.noscript')}
    </div>
  </noscript>
  <div id="nav" role="navigation" aria-label="${T('seo.navAria')}"></div>
  <main id="main-content">
    <div id="app"></div>
    <section id="seo-static">
      <nav aria-label="${T('seo.breadcrumbAria')}"><a href="/">${T('common.home')}</a> &rsaquo; ${htmlEscape(cert.name)}</nav>
      <h1>${flagHTML(cert.country, certLang(cert))}${cert.seoH1 ? htmlEscape(cert.seoH1) : T(codeTag ? 'seo.cert.h1' : 'seo.cert.h1NoCode', { name: htmlEscape(seoName), code: noTr(htmlEscape(cert.code)) })}</h1>
      ${total > 0 ? `<p class="exam-badges">${examBadge}</p>` : ''}${groupPick ? `
      ${groupPick}` : ''}
      <p>${cert.seoIntro ? htmlEscape(cert.seoIntro) : T('seo.cert.intro', { name: htmlEscape(seoName), total: N(total), domains: N(cert.domains.length), code: noTr(htmlEscape(cert.code)) })}</p>
      ${cert.about ? `<p>${htmlEscape(cert.about)}</p>` : ''}
      ${cert.details ? `<p><em>${htmlEscape(cert.details)}</em></p>` : ''}
      ${cert.exam ? `<h2>${T('seo.cert.examTitle')}</h2>
      <table class="cert-exam-table">
        <tbody>
          ${[
            [T('seo.cert.examQuestions'), cert.exam.questions],
            [T('seo.cert.examTime'), cert.exam.minutes ? T('seo.cert.examMinutes', { count: N(cert.exam.minutes) }) : null],
            [T('seo.cert.examPassing'), cert.exam.passing],
            [T('seo.cert.examCost'), cert.exam.cost],
            [T('seo.cert.examDelivery'), cert.exam.delivery],
            [T('seo.cert.examValidity'), cert.exam.validity],
            [T('seo.cert.examPrereq'), cert.exam.prerequisites],
            [T('seo.cert.examRetake'), cert.exam.retake],
          ].filter(([, v]) => v != null && v !== '').map(([label, value]) =>
            `<tr><th scope="row">${htmlEscape(label)}</th><td>${htmlEscape(String(value))}</td></tr>`
          ).join('\n          ')}
        </tbody>
      </table>
      ${cert.exam.source ? `<p class="cert-exam-source">${T('seo.cert.examSource', { url: htmlEscape(cert.exam.source) })}</p>` : ''}` : ''}
      ${bookingLinkHtml(cert, htmlEscape)}
      ${subnetLinkHtml(cert)}
      ${certSamplesHtml({ cert, samples, T, N, esc: htmlEscape, signs: SIGNS })}
      <h2>${T('seo.cert.domainsTitle')}</h2>
      <ul>
          ${domainListHtml}
      </ul>
      ${certTermsHtml({ items: acronyms, id: 'acronyms', title: T('seo.cert.acronymsTitle', { code: noTr(htmlEscape(cert.code)) }), keep: () => true, T, N, esc: htmlEscape, ...(acroLink ? { limit: ACRO_PAGE.PREVIEW, moreHtml: acroLink } : {}) })}
      ${certTermsHtml({ items: services, id: 'key-terms', title: T('seo.cert.conceptsTitle', { code: noTr(htmlEscape(cert.code)) }), keep: isAcronym, T, N, esc: htmlEscape })}
      ${affiliateHtml ? `<h2>${T('seo.cert.resourcesTitle')}</h2>
      <ul>
          ${affiliateHtml}
      </ul>` : ''}
      <h2>${T('seo.cert.aboutTitle')}</h2>
      <p>${T('seo.cert.aboutP1', { name: htmlEscape(cert.name) })}</p>
      <p>${T('seo.cert.aboutP2')}</p>
      <p class="cert-trust">${T('seo.trust', { code: noTr(htmlEscape(cert.code)) })}</p>
      <p class="cert-byline">${bylineHtml(modified, publishedDate, cert)}</p>
    </section>
    <article class="cert-guide-content">
      ${buildCertGuideHtml(cert)}
      ${cert.faq ? buildFaqHtml(cert, faq) : ''}
      ${related.length ? `<section class="cert-related">
        <h2>${T('seo.cert.relatedTitle')}</h2>
        <div class="cert-related-grid">
          ${related.map(r => `<a class="cert-related-card" href="/${r.slug}/">
            <div class="cert-related-vendor">${htmlEscape(r.vendor || '')}</div>
            <div class="cert-related-name">${htmlEscape(r.name)}</div>
            <div class="cert-related-code" translate="no">${htmlEscape(r.code)}</div>
            <div class="cert-related-tag">${htmlEscape(r.tagline || '')}</div>
          </a>`).join('\n          ')}
        </div>
      </section>` : ''}
      ${roadmapLinksHtml(cert)}
      ${versusLinksHtml(cert, VERSUS, htmlEscape)}
      ${bookingLinkHtml(cert, htmlEscape)}
      ${subnetLinkHtml(cert)}
      ${acronymLinkHtml(cert, acronyms, htmlEscape, 'cert-acro-link')}
      ${sisterLinkHtml(cert)}
      <p class="cert-byline cert-guide-byline">
        <time datetime="${publishedDate}">${T('seo.bylinePublished', { date: displayDate(publishedDate, cert) })}</time>${modified !== publishedDate ? ` · <time datetime="${modified}">${T('seo.bylineUpdatedShort', { date: displayDate(modified, cert) })}</time>` : ''}
        · ${T('seo.bylineBy')}
      </p>
    </article>
  </main>
  <div id="footer" role="contentinfo"></div>
  <script type="module" src="/js/app.js"></script>
  <script>
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }
  </script>
</body>
</html>
`;
}

function buildDomainOgSvg(cert, domain) {
  if (cert.ogCard === 'stars-and-stripes') {
    const big = domain.name.length <= 22;
    return starsAndStripesOgSvg({
      brand: `QuizBuffet · ${cert.ogTitle || cert.name}`,
      titleLines: big ? [domain.name] : wrapOgTitle(domain.name, 28), titleSize: big ? 84 : 64, sub: cert.ogSub || cert.code,
      line: t('og.domainLine', {}, certLang(cert)), foot: t('og.domainSub', {}, certLang(cert)),
    });
  }
  const palette = {
    'comptia-security-plus':   '#0b6e4f',
    'comptia-network-plus':    '#1f4287',
    'comptia-cloud-plus':      '#2b6cb0',
    'comptia-cysa-plus':       '#9c1d1d',
    'comptia-pentest-plus':    '#7a1f1f',
    'comptia-a-plus-core-1':   '#5b3a8c',
    'comptia-a-plus-core-2':   '#5b3a8c',
    'comptia-itf-plus':        '#8a4a00',
    'comptia-data-plus':       '#a83b5b',
  };
  const bg = palette[cert.slug] || '#333333';
  // Domain names run much longer than cert names (CPA and AWS domains hit 60-75 chars), so
  // the same overflow the cert OG image has at full size is worse here without wrapping.
  const domName = clipText(domain.name, 60);
  const fitsBig = domName.length <= 25;
  const fontSize = fitsBig ? 80 : 54;
  const titleLines = fitsBig ? [domName] : wrapOgTitle(domName, 34);
  const lineGap = Math.round(fontSize * 0.83);
  const titleStartY = titleLines.length > 1 ? 260 : 300;
  const titleSvg = titleLines.map((line, i) =>
    `<text x="60" y="${titleStartY + i * lineGap}" font-family="Nunito, system-ui, sans-serif" font-size="${fontSize}" fill="#ffffff" font-weight="700">${htmlEscape(line)}</text>`
  ).join('\n  ');
  const certNameY = titleStartY + (titleLines.length - 1) * lineGap + 80;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${bg}"/>
  <text x="60" y="160" font-family="Nunito, system-ui, sans-serif" font-size="44" fill="#ffffff" font-weight="600" opacity="0.85">QuizBuffet · ${htmlEscape(cert.code)}</text>
  ${titleSvg}
  <text x="60" y="${certNameY}" font-family="Nunito, system-ui, sans-serif" font-size="36" fill="#ffffff" opacity="0.85">${htmlEscape(clipText(cert.name, 58))}</text>
  <text x="60" y="540" font-family="Nunito, system-ui, sans-serif" font-size="40" fill="#ffffff" opacity="0.95" font-weight="600">${htmlEscape(t('og.domainLine', {}, certLang(cert)))}</text>
  <text x="60" y="590" font-family="Nunito, system-ui, sans-serif" font-size="28" fill="#ffffff" opacity="0.8">${htmlEscape(t('og.domainSub', {}, certLang(cert)))}</text>
</svg>`;
}

async function buildDomainHtml(cert, domain, questions) {
  const T = (key, vars) => t(key, vars, certLang(cert));
  const N = n => numFor(cert, n);
  const P = n => pctFor(cert, n);
  const services = await loadServices(cert.slug);
  const keyTerms = services.length ? pickKeyTerms(services, domainSearchWords(domain, questions)) : [];
  const count = questions.length;
  // Domain pages with zero questions get noindex, clears automatically when questions ship.
  const robotsMeta = count === 0
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const domainRelPath = `data/certifications/${cert.slug}/${domain.slug}.json`;
  const modified = lastCommitDate(domainRelPath);
  const publishedDate = firstPublishDate(`${cert.slug}/${domain.slug}`, domainRelPath);
  const url = `${SITE}/${cert.slug}/${domain.slug}/`;
  const ogImage = `${SITE}/icons/og/${cert.slug}-${domain.slug}.png`;
  const domNum = domain.number ? `${domain.number} ` : '';
  const shortName = cert.name.replace(/^AWS Certified |^Microsoft |^CompTIA |^Cisco /i, '').replace(/–|—/g, '-').trim();
  const seoName = cert.seoName || cert.name;
  // Search Console: domain titles should read like the cert titles (B1), lead with the
  // recognizable cert name and keep "Practice Quiz", not the raw exam code. Domain names can
  // be long: if seoName + domain.name would run past a safe budget, drop to the shorter
  // cert.code instead of truncating the domain name itself (that previously produced
  // duplicate/mid-word-cut titles: see real-estate-license).
  const titleLead = (seoName.length + domain.name.length > 52) ? cert.code : seoName;
  // Drop a word repeated across the lead/domain-name boundary (seoName "CPR and AED" +
  // domain "AED Operation" would otherwise read "CPR and AED AED Operation").
  const leadWords = titleLead.trim().split(/\s+/);
  const domainWords = domain.name.trim().split(/\s+/);
  // Only English puts the two side by side; other languages separate them ("Quiz ... {cert} : {domain}").
  const titleRest = isEnCert(cert) && leadWords[leadWords.length - 1].toLowerCase() === domainWords[0].toLowerCase()
    ? domainWords.slice(1).join(' ')
    : domain.name;
  const titleNoCount = titleRest ? T('seo.domain.title', { cert: titleLead, domain: titleRest }) : T('seo.domain.titleBare', { domain: titleLead });
  const titleWithCount = titleRest ? T('seo.domain.titleCount', { cert: titleLead, domain: titleRest, count: N(count) }) : `${titleNoCount} (${count} Questions)`;
  // Tiers: with count, without count, code as lead, domain name alone. Never cut "Practice Quiz".
  const codeNoCount = T('seo.domain.title', { cert: cert.code, domain: domain.name });
  const bareNoCount = T('seo.domain.titleBare', { domain: domain.name });
  // With a current bank each lead (cert name, then exam code, then the domain alone) is tried with
  // the year first, then without it, so the year never pushes the cert name out of the lead.
  const year = count > 0 ? yearFor(cert) : '';
  const withYear = (lead, rest) => rest
    ? [T('seo.domain.titleYearCount', { cert: lead, domain: rest, count: N(count), year }), T('seo.domain.titleYear', { cert: lead, domain: rest, year })]
    : [T('seo.domain.titleYearBare', { domain: lead, year })];
  const plainTiers = count > 0
    ? [titleWithCount, titleNoCount, T('seo.domain.titleCount', { cert: cert.code, domain: domain.name, count: N(count) }), codeNoCount, bareNoCount]
    : [titleNoCount, codeNoCount, bareNoCount];
  const domainTiers = year
    ? [...withYear(titleLead, titleRest), plainTiers[0], plainTiers[1], ...withYear(cert.code, domain.name), plainTiers[2], plainTiers[3], ...withYear(domain.name, ''), plainTiers[4]]
    : plainTiers;
  // baseTitle (no year) names the page in JSON-LD; fullTitle is the <title> and og/twitter title.
  const baseTitle = domain.seoTitle
    ? clipText(fillSeoTitle(domain.seoTitle, ''), 60)
    : (plainTiers.find(s => s.length <= 60) || T('seo.domain.titleFallback', { domain: clipText(domain.name, 54).replace(/[,;:]+$/, '') }));
  const fullTitle = domain.seoTitle
    ? clipText(fillSeoTitle(domain.seoTitle, year), 60)
    : (domainTiers.find(s => s.length <= 60) || baseTitle);
  const domainTitleYear = year && fullTitle !== baseTitle && fullTitle.includes(year) ? year : '';
  const weight = examWeight(cert, domain);
  const desc = count > 0
    ? clipText(squash(cert, T(weight ? 'seo.domain.desc' : 'seo.domain.descNoWeight', { code: cert.code, domain: domain.name, pct: P(weight), count: N(count) })), 155, certLang(cert))
    : clipText(squash(cert, T(weight ? 'seo.domain.descSoon' : 'seo.domain.descSoonNoWeight', { code: cert.code, domain: domain.name, pct: P(weight), cert: shortName })), 155, certLang(cert));

  // Up to 8 sample questions, mixed difficulty, for static content (G2).
  const sample = pickMixedSample(questions, 8);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': T('common.home'), 'item': `${SITE}/` },
          { '@type': 'ListItem', 'position': 2, 'name': T('seo.crumbCert', { name: cert.name }), 'item': `${SITE}/${cert.slug}/` },
          { '@type': 'ListItem', 'position': 3, 'name': domain.name, 'item': url },
        ],
      },
      {
        '@type': 'Quiz',
        'provider': ORG,
        'name': baseTitle,
        'description': desc,
        'url': url,
        'image': ogImage,
        'inLanguage': inLanguageFor(cert),
        'dateModified': modified,
        'about': { '@type': 'Thing', 'name': domain.name },
        'educationalLevel': cert.educationalLevel || T('seo.domain.ldLevel'),
        'learningResourceType': T('seo.domain.ldType'),
        'isAccessibleForFree': true,
        'numberOfItems': count,
        // Names the parent certification so Google can connect the quiz to the credential
        'assesses': {
          '@type': 'DefinedTerm',
          'name': `${cert.name}: ${domain.name}`,
          'inDefinedTermSet': cert.name,
        },
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
        'isPartOf': {
          '@type': 'Course',
          'name': T('seo.domain.ldCourse', { code: cert.code }),
          'url': `${SITE}/${cert.slug}/`,
        },
      },
      ...(sample.length ? [{
        '@type': 'FAQPage',
        // Google truncates long FAQ schema anyway: keep this to a small subset even though
        // the visible page now shows up to 8 sample questions (G2).
        'mainEntity': sample.slice(0, 4).map(q => {
          const correct = (q.answers || []).find(a => a.id === q.correct);
          const correctText = correct?.text || '';
          const explanation = q.explanations?.[q.correct] || '';
          return {
            '@type': 'Question',
            'name': q.text,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': trimToFirstSentence(correctText ? `${correctText}. ${explanation}` : explanation),
            },
          };
        }),
      }] : []),
    ],
  };

  const otherDomainsHtml = cert.domains.filter(d => d.slug !== domain.slug).map(d => {
    const num = d.number ? `${d.number} ` : '';
    return `<li><a href="/${cert.slug}/${d.slug}/">${htmlEscape(num + d.name)}</a></li>`;
  }).join('\n          ');

  // G4: a compact nav under the H1 so sibling domains aren't only reachable via the full
  // list at the bottom of the page (below the fold on longer pages).
  const domainPillsHtml = cert.domains.map(d => {
    const isCurrent = d.slug === domain.slug;
    const label = htmlEscape(d.number ? `${d.number} ${d.name}` : d.name);
    return isCurrent
      ? `<span class="seo-domain-pill seo-domain-pill-current" aria-current="page">${label}</span>`
      : `<a class="seo-domain-pill" href="/${cert.slug}/${d.slug}/">${label}</a>`;
  }).join('\n          ');

  const sampleHtml = sample.map(q => {
    const answersHtml = (q.answers || []).map(a => {
      const isCorrect = a.id === q.correct;
      return `<li class="seo-sample-answer${isCorrect ? ' seo-sample-correct' : ''}">${a.id.toUpperCase()}. ${htmlEscape(a.text)}</li>`;
    }).join('\n            ');
    const explanation = q.explanations?.[q.correct] || '';
    return `<details class="seo-sample-q" data-qb-q="${cert.slug}/${domain.slug}/${q.id}">
        <summary>${htmlEscape(q.text)}</summary>
        ${staticSignHtml(q, SIGNS, htmlEscape)}
        <ul class="seo-sample-answers">
            ${answersHtml}
        </ul>
        ${explanation ? `<p class="seo-sample-explain">${htmlEscape(explanation)}</p>` : ''}
      </details>`;
  }).join('\n      ');

  return `<!DOCTYPE html>
<html lang="${htmlLangFor(cert)}"${yearMark(domainTitleYear)}>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${htmlEscape(fullTitle)}</title>
  <meta name="description" content="${htmlEscape(desc)}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="${robotsMeta}">

  <meta property="og:type"        content="website">
  <meta property="og:site_name"   content="QuizBuffet">
  <meta property="og:title"       content="${htmlEscape(fullTitle)}">
  <meta property="og:description" content="${htmlEscape(desc)}">
  <meta property="og:image"       content="${ogImage}">
  <meta property="og:image:width"  content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:type"   content="image/png">
  <meta property="og:url"         content="${url}">${ogLocaleMeta(cert)}

  <meta name="twitter:card"        content="summary_large_image">
  <meta name="twitter:title"       content="${htmlEscape(fullTitle)}">
  <meta name="twitter:description" content="${htmlEscape(desc)}">
  <meta name="twitter:image"       content="${ogImage}">

  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" title="LLM-friendly index" href="/llms.txt">
  <link rel="alternate" type="text/markdown" title="LLM full content" href="/llms-full.txt">
  <link rel="alternate" type="application/rss+xml" title="QuizBuffet, new certs and updates" href="/feed.xml">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/android-icon-192x192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon-180x180.png">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="manifest" href="/manifest.json">
  <meta name="apple-mobile-web-app-title" content="QuizBuffet">
  <meta name="msapplication-TileColor" content="#ffffff">
  <meta name="msapplication-TileImage" content="/ms-icon-144x144.png">
  <meta name="msapplication-config" content="/browserconfig.xml">
  <meta name="theme-color" content="#333333">

  <!-- J11: does NOT add classList.add('js') here (unlike the coming-soon template). Doing
       so immediately would trip css/style.css's html.js #seo-static{display:none} before
       #app has anything real to show, hiding this page's fast, real, always-present static
       content in favor of a blank gap while the SPA's JS boots. The page's init script adds
       the 'js' class itself, right after its first real content write to #app, so the
       handoff from static to interactive happens in one step with nothing hidden early. -->
  <script>try{${LOW_DATA_JS}${THEME_HEAD_JS}var c=localStorage.getItem('qb_color')||'white';document.documentElement.dataset.color=c;var cur=localStorage.getItem('qb_cursor')||'pencil';document.documentElement.dataset.cursor=cur;}catch(e){}</script>

  ${buildConsentGtagBlock()}

  <!-- Preload the woff2 files we use above the fold so they're ready before paint and don't cause font-swap CLS. -->
  <!-- No Google Fonts stylesheet here: the faces are declared inline (FONT_FACES), see the comment on it. -->
  <link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/playfair-400i-latin.woff2">
  <link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/playfair-600-latin.woff2">
  <!-- IM Fell English SC is styled ONLY by .section-title and .featured-label::after
       (css/style.css, [data-color="buffet"] rules), both classes that exist ONLY on the
       home page. Verified 2026-09-06: a repo-wide search for class="section-title" across
       all 363 generated pages matches only the repo root index.html; the "Exam Domains"
       h2 on a cert page is a bare, unclassed h2 inside #seo-static (itself hidden by the
       html.js #seo-static display:none rule once JS runs), and the domain page's
       sibling-nav/sample-question markup uses seo-domain-pills/seo-sample-star classes,
       not section-title. A prior pass restored this family here on the (unverified) belief
       that section-title appears on these page types; if you can find a real occurrence,
       re-revert with the file/line, but re-verify against the actual generated HTML this
       specific way first, not just the class's existence somewhere in css/style.css. -->
  ${FONT_FACES}
  <link rel="preload" as="style" href="/css/style.min.css" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="/css/style.min.css"></noscript>
  <!-- #app stays hidden until the SPA's init has drawn real content and added html.js (same task),
       so the empty route shell (painted while init awaits its data) never pushes the static page
       down: the static copy is swapped for the app in one step (CLS up to 0.85 on domain pages). -->
  <style>
    #app{min-height:100vh}#app:empty{min-height:0}html:not(.js) #app{display:none}html.js #seo-static{display:none}
    #nav{min-height:97px}
    #cs-marquee{min-height:62px}
    #hero{min-height:360px}
    #featured{min-height:240px}
    #total-badge{min-height:120px}
    @media (max-width:720px){#nav{min-height:97px}#hero{min-height:280px}#total-badge{min-height:140px}}
    @media (max-width:559px){#nav{min-height:99px}}
    body::before,body::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:-1}
    body::before{background-image:radial-gradient(circle,rgba(0,0,0,0.09) 1px,transparent 1px);background-size:44px 44px}
    body::after{background-image:radial-gradient(circle,rgba(0,0,0,0.06) 1px,transparent 1px);background-size:66px 66px;background-position:22px 22px}
    @keyframes bg-pulse-a{0%,100%{opacity:.4}50%{opacity:1}}
    @keyframes bg-pulse-b{0%,100%{opacity:1}50%{opacity:.2}}
  </style>

  <script type="application/ld+json" id="json-ld">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a href="#main-content" class="skip-link">${T('seo.skip')}</a>
  <noscript>
    <div style="background:#1c1c1c;color:#fff;padding:12px 18px;text-align:center;font:14px/1.5 Nunito,system-ui,sans-serif">
      ${T('seo.noscript')}
    </div>
  </noscript>
  <div id="nav" role="navigation" aria-label="${T('seo.navAria')}"></div>
  <main id="main-content">
    <div id="app"></div>
    <section id="seo-static">
      <nav aria-label="${T('seo.breadcrumbAria')}"><a href="/">${T('common.home')}</a> &rsaquo; <a href="/${cert.slug}/">${htmlEscape(cert.name)}</a> &rsaquo; ${htmlEscape(domain.name)}</nav>
      <h1>${flagHTML(cert.country, certLang(cert))}${domain.seoH1 ? htmlEscape(domain.seoH1) : T('seo.domain.h1', { domain: htmlEscape(domNum + domain.name), code: noTr(htmlEscape(cert.code)) })}</h1>
      ${cert.domains.length > 1 ? `<nav class="seo-domain-pills" aria-label="${T('seo.domain.pillsAria', { code: htmlEscape(cert.code) })}">
          ${domainPillsHtml}
      </nav>` : ''}
      <p>${T(weight ? 'seo.domain.intro' : 'seo.domain.introNoWeight', { count: N(count), pct: P(weight), code: noTr(htmlEscape(cert.code)) })}</p>
      <p>${T('seo.domain.partOf', { url: `/${cert.slug}/`, name: htmlEscape(cert.name) })}</p>
      ${sampleHtml ? `<h2>${T('seo.domain.sampleTitle')}</h2>
      ${sampleHtml}` : ''}
      ${keyTerms.length ? `<h2>${T('seo.domain.termsTitle')}</h2>
      <ul class="seo-key-terms">
          ${keyTerms.map(k => `<li><strong>${isAcronym(k.a) ? noTr(htmlEscape(k.a)) : htmlEscape(k.a)}:</strong> ${htmlEscape(k.d)}</li>`).join('\n          ')}
      </ul>` : ''}
      <section class="seo-share">
        <h2>${T('seo.domain.shareTitle')}</h2>
        <p>${T('seo.domain.shareBody')}</p>
        <p><code class="seo-share-url">${htmlEscape(url)}</code></p>
        <p><code class="seo-share-snippet">&lt;a href="${htmlEscape(url)}"&gt;${T('seo.domain.shareAnchor', { name: htmlEscape(seoName), domain: htmlEscape(domain.name) })}&lt;/a&gt;</code></p>
      </section>
      ${otherDomainsHtml ? `<h2>${T('seo.domain.othersTitle', { code: noTr(htmlEscape(cert.code)) })}</h2>
      <ul>
          ${otherDomainsHtml}
      </ul>` : ''}
      <p><a href="/${cert.slug}/">${T('seo.domain.backLink', { code: noTr(htmlEscape(cert.code)) })}</a></p>
      <p class="cert-trust">${T('seo.trust', { code: noTr(htmlEscape(cert.code)) })}</p>
      <p class="cert-byline">${bylineHtml(modified, publishedDate, cert)}</p>
    </section>
  </main>
  <div id="footer" role="contentinfo"></div>
  <script type="module" src="/js/app.js"></script>
  <script>
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }
  </script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// SPA route shells (share previews). The quiz routes (/<slug>/<domain>/quiz/, /<slug>/mix/)
// and /progress/ are SPA-only: without a real file GitHub Pages answers them with 404.html
// (HTTP 404, no og tags), so a link copied from the address bar mid-quiz shares with no card.
// Each shell is a small static page: head with the parent page's OG card, noindex, a
// canonical to the parent (quiz) or to itself (progress), and an empty #app the SPA boots
// into. <html data-shell="1"> tells keepStaticHead() to leave this head alone on first load
// and tells the check scripts the non-self canonical is on purpose. Never listed in
// sitemap.xml, feed.xml or the llms files. No #seo-static, so no html.js class either.
// ---------------------------------------------------------------------------
const dedupeParens = s => String(s).replace(/\(([^)]+)\)\s*\(\1\)/g, '($1)');
function buildSpaShellHtml({ cert = null, url, canonical, title, desc, ogImage, ogAlt }) {
  const T = (key, vars) => t(key, vars, certLang(cert));
  const full = /QuizBuffet/.test(title) ? dedupeParens(title) : `${dedupeParens(title)} | QuizBuffet`;
  desc = dedupeParens(desc);
  return `<!DOCTYPE html>
<html lang="${htmlLangFor(cert)}" data-shell="1">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${htmlEscape(full)}</title>
  <meta name="description" content="${htmlEscape(desc)}">
  <link rel="canonical" href="${canonical}">
  <meta name="robots" content="noindex,follow">

  <meta property="og:type"        content="website">
  <meta property="og:site_name"   content="QuizBuffet">
  <meta property="og:title"       content="${htmlEscape(full)}">
  <meta property="og:description" content="${htmlEscape(desc)}">
  <meta property="og:image"       content="${ogImage}">
  <meta property="og:image:width"  content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:type"   content="image/png">
  <meta property="og:image:alt"    content="${htmlEscape(ogAlt)}">
  <meta property="og:url"         content="${url}">
  <meta property="og:locale"      content="${ogLocale(certLang(cert), cert?.country)}">

  <meta name="twitter:card"        content="summary_large_image">
  <meta name="twitter:title"       content="${htmlEscape(full)}">
  <meta name="twitter:description" content="${htmlEscape(desc)}">
  <meta name="twitter:image"       content="${ogImage}">

  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon-180x180.png">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="manifest" href="/manifest.json">
  <meta name="apple-mobile-web-app-title" content="QuizBuffet">
  <meta name="theme-color" content="#333333">
  <script>try{${LOW_DATA_JS}${THEME_HEAD_JS}var c=localStorage.getItem('qb_color')||'white';document.documentElement.dataset.color=c;var cur=localStorage.getItem('qb_cursor')||'pencil';document.documentElement.dataset.cursor=cur;}catch(e){}</script>

  ${buildConsentGtagBlock()}

  ${FONT_FACES}
  <link rel="stylesheet" href="/css/style.min.css">
  <style>
    #app{min-height:100vh}
    #nav{min-height:88px}
    @media (max-width:720px){#nav{min-height:96px}}
  </style>
</head>
<body>
  <a href="#main-content" class="skip-link">${T('seo.skip')}</a>
  <noscript>
    <div style="background:#1c1c1c;color:#fff;padding:12px 18px;text-align:center;font:14px/1.5 Nunito,system-ui,sans-serif">
      ${T('seo.noscript')}
    </div>
  </noscript>
  <div id="nav" role="navigation" aria-label="${T('seo.navAria')}"></div>
  <main id="main-content">
    <div id="app"></div>
  </main>
  <div id="footer" role="contentinfo"></div>
  <script type="module" src="/js/app.js"></script>
  <script>
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }
  </script>
</body>
</html>
`;
}

// /<slug>/<domain>/quiz/: same title and description the SPA sets on this route
// (quiz.metaTitle / quiz.metaDesc), the domain page's card, canonical to the domain page.
function buildDomainQuizShellHtml(cert, domain, count) {
  const T = (key, vars) => t(key, vars, certLang(cert));
  const vars = { domain: domain.name, name: cert.name, code: cert.code, count: numFor(cert, count) };
  return buildSpaShellHtml({
    cert,
    url: `${SITE}/${cert.slug}/${domain.slug}/quiz/`,
    canonical: `${SITE}/${cert.slug}/${domain.slug}/`,
    title: T('quiz.metaTitle', vars),
    desc: count > 0 ? T('quiz.metaDesc', vars) : T('quiz.mixMetaDesc', { name: cert.name }),
    ogImage: `${SITE}/icons/og/${cert.slug}-${domain.slug}.png`,
    ogAlt: `${cert.name}: ${domain.name}`,
  });
}

// /<slug>/mix/: the cert-wide mixed quiz, the cert page's card, canonical to the cert page.
function buildMixQuizShellHtml(cert) {
  const T = (key, vars) => t(key, vars, certLang(cert));
  return buildSpaShellHtml({
    cert,
    url: `${SITE}/${cert.slug}/mix/`,
    canonical: `${SITE}/${cert.slug}/`,
    title: T('quiz.mixName', { name: cert.name }),
    desc: T('quiz.mixMetaDesc', { name: cert.name }),
    ogImage: `${SITE}/icons/og/${cert.slug}.png`,
    ogAlt: cert.name,
  });
}

// /progress/: per-browser page with no parent that says the same thing, so the canonical is
// its own URL (noindex keeps it out of the index); the site card.
function buildProgressShellHtml() {
  return buildSpaShellHtml({
    url: `${SITE}/progress/`,
    canonical: `${SITE}/progress/`,
    title: t('progress.metaTitle', {}, 'en'),
    desc: t('progress.metaDesc', {}, 'en'),
    ogImage: `${SITE}/icons/og/site.png`,
    ogAlt: 'QuizBuffet',
  });
}

// /party/: the Make it social join page (players type the room code or arrive from the host's QR
// code). Per-game and noindex; its parent is the home page, so the canonical is the home page
// and the card is the site card.
function buildPartyShellHtml() {
  return buildSpaShellHtml({
    url: `${SITE}/party/`,
    canonical: `${SITE}/`,
    title: t('party.joinTitle', {}, 'en'),
    desc: t('party.joinMetaDesc', {}, 'en'),
    ogImage: `${SITE}/icons/og/site.png`,
    ogAlt: 'QuizBuffet',
  });
}

function buildComingSoonOgSvg(cert) {
  const bg = '#444444';
  // Several coming-soon names run long ("Electrician License (Apprentice / Journeyman /
  // Master)"), same overflow risk as the live-cert OG image, so wrap the same way.
  const fitsBig = cert.name.length <= 24;
  const fontSize = fitsBig ? 76 : 54;
  const titleLines = fitsBig ? [cert.name] : wrapOgTitle(cert.name, 32);
  const lineGap = Math.round(fontSize * 0.83);
  const titleStartY = titleLines.length > 1 ? 270 : 320;
  const titleSvg = titleLines.map((line, i) =>
    `<text x="60" y="${titleStartY + i * lineGap}" font-family="Nunito, system-ui, sans-serif" font-size="${fontSize}" fill="#ffffff" font-weight="700">${htmlEscape(line)}</text>`
  ).join('\n  ');
  const codeY = titleStartY + (titleLines.length - 1) * lineGap + 70;
  const badge = t('og.soonBadge', {}, certLang(cert));
  const badgeW = isEnCert(cert) ? 380 : Math.max(380, Math.round(badge.length * 24) + 40);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${bg}"/>
  <text x="60" y="180" font-family="Nunito, system-ui, sans-serif" font-size="48" fill="#ffffff" font-weight="600" opacity="0.85">QuizBuffet</text>
  ${titleSvg}
  <text x="60" y="${codeY}" font-family="Nunito, system-ui, sans-serif" font-size="40" fill="#ffffff" opacity="0.85">${htmlEscape(cert.code)}</text>
  <rect x="60" y="450" width="${badgeW}" height="80" rx="12" fill="#ffd24a"/>
  <text x="80" y="505" font-family="Nunito, system-ui, sans-serif" font-size="42" fill="#222222" font-weight="700">${htmlEscape(badge)}</text>
  <text x="60" y="585" font-family="Nunito, system-ui, sans-serif" font-size="26" fill="#ffffff" opacity="0.8">${htmlEscape(t('og.soonSub', {}, certLang(cert)))}</text>
</svg>`;
}

// Curated category mapping for live certs: used to find "related" recommendations on coming-soon pages
// Mirrored by LIVE_CATEGORY in js/data/certifications/liveCategory.js (home grid + footer): add new slugs to both.
const LIVE_CATEGORY_MAP = {
  'comptia-a-plus-core-1':              'IT Foundations',
  'comptia-a-plus-core-2':              'IT Foundations',
  'comptia-itf-plus':                   'IT Foundations',
  'comptia-network-plus':               'Networking',
  'cisco-ccna':                         'Networking',
  'comptia-security-plus':              'Cybersecurity',
  'comptia-cysa-plus':                  'Cybersecurity',
  'comptia-pentest-plus':               'Cybersecurity',
  'isc2-cissp':                         'Cybersecurity',
  'aws-security-specialty':             'Cybersecurity',
  'comptia-cloud-plus':                 'Cloud',
  'aws-cloud-practitioner':             'Cloud',
  'aws-solutions-architect-associate':  'Cloud',
  'aws-cloudops-engineer-associate':    'Cloud',
  'aws-developer-associate':            'Cloud',
  'aws-devops-engineer-professional':   'Cloud',
  'aws-solutions-architect-professional': 'Cloud',
  'aws-advanced-networking-specialty':  'Networking',
  'microsoft-az-900':                   'Cloud',
  'microsoft-az-104':                   'Cloud',
  'aws-ai-practitioner':                'Data & AI',
  'aws-ml-engineer-associate':          'Data & AI',
  'aws-genai-developer-professional':   'Data & AI',
  'aws-data-engineer-associate':        'Data & AI',
  'comptia-data-plus':                  'Data & AI',
  'itil-foundation':                    'IT Service Management',
  'osha-10-construction':               'Safety',
  'osha-30-construction':               'Safety',
  'forklift-certification':             'Safety',
  'cdl-class-a':                        'Transportation',
  'real-estate-license':                'Real Estate',
  'nmls-mlo':                           'Mortgage',
  'faa-part-107':                       'Aviation',
  'personal-trainer-nasm':              'Fitness',
  'cpr-aed':                            'Healthcare',
  'quickbooks-proadvisor':              'Accounting',
  'bls':                                'Healthcare',
  'ceh':                                'Cybersecurity',
  'comptia-project-plus':               'Project Management',
  'cpa-aud':                            'Finance',
  'cpa-bar':                            'Finance',
  'cpa-far':                            'Finance',
  'cpa-isc':                            'Finance',
  'cpa-reg':                            'Finance',
  'cpa-tcp':                            'Finance',
  'barber-license':                     'Beauty',
  'barber-no-chemical':                 'Beauty',
  'cosmetology-license':                'Beauty',
  'micropigmentation':                  'Beauty',
  'tattoo-license':                     'Beauty',
};

// Pick up to N live certs in the same category as the coming-soon cert
function pickRelatedLive(comingCert, liveCerts, n = 3) {
  // comingCert.category exists on coming-soon.json entries; a live cert has no .category
  // field of its own (only LIVE_CATEGORY_MAP does) — check both so this also works when the
  // reference cert is itself live (F3), not just for coming-soon pages.
  const cat = LIVE_CATEGORY_MAP[comingCert.slug] || comingCert.category || 'Other';
  const sameCategory = liveCerts.filter(c => (LIVE_CATEGORY_MAP[c.slug] || c.category || 'Other') === cat);
  if (sameCategory.length >= n) return sameCategory.slice(0, n);
  // Fallback: pad with assorted live certs from other categories
  const others = liveCerts.filter(c => !sameCategory.includes(c)).slice(0, n - sameCategory.length);
  return [...sameCategory, ...others].slice(0, n);
}

// Generate Amazon search URL with the site's affiliate tag
function udemyDeepLink(destUrl) {
  // Impact Radius deep link: `u` param is the URL-encoded destination on udemy.com
  return `https://trk.udemy.com/c/7254431/3193860/39854?u=${encodeURIComponent(destUrl)}`;
}

function udemySearch(query) {
  return udemyDeepLink(`https://www.udemy.com/courses/search/?q=${encodeURIComponent(query)}`);
}

// Use cert.udemyCourseUrl if set (deep-link to the specific bestseller course for that cert),
// otherwise fall back to a Udemy search filtered by cert code + name.
function udemyForCert(cert) {
  if (cert.udemyCourseUrl) return udemyDeepLink(cert.udemyCourseUrl);
  return udemySearch(`${cert.code} ${cert.name}`);
}

function amazonSearch(query) {
  const q = encodeURIComponent(query);
  return `https://www.amazon.com/s?k=${q}&tag=0003aa-20`;
}

function buildComingSoonHtml(cert, priority, allLiveCerts = []) {
  const T = (key, vars) => t(key, vars, certLang(cert));
  const url = `${SITE}/${cert.slug}/`;
  const ogImage = `${SITE}/icons/og/${cert.slug}.png`;
  const shortName = cert.name.replace(/^AWS Certified |^Microsoft |^CompTIA |^Cisco /i, '').replace(/–|—/g, '-').trim();
  const fullTitle = clipText(T('seo.soon.title', { code: cert.code }), 60);
  const desc = clipText(squash(cert, T('seo.soon.desc', { code: cert.code })), 155, certLang(cert));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': T('common.home'), 'item': `${SITE}/` },
          { '@type': 'ListItem', 'position': 2, 'name': T('seo.crumbCert', { name: cert.name }), 'item': url },
        ],
      },
      {
        '@type': 'Course',
        'name': fullTitle,
        'courseCode': cert.code,
        'description': cert.about || desc,
        'url': url,
        'provider': ORG,
        'educationalCredentialAwarded': cert.name,
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="${htmlLangFor(cert)}" data-coming-soon="1">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${htmlEscape(fullTitle)}</title>
  <meta name="description" content="${htmlEscape(desc)}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="noindex, follow">

  <meta property="og:type"        content="website">
  <meta property="og:site_name"   content="QuizBuffet">
  <meta property="og:title"       content="${htmlEscape(fullTitle)}">
  <meta property="og:description" content="${htmlEscape(desc)}">
  <meta property="og:image"       content="${ogImage}">
  <meta property="og:image:width"  content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:type"   content="image/png">
  <meta property="og:url"         content="${url}">${ogLocaleMeta(cert)}

  <meta name="twitter:card"        content="summary_large_image">
  <meta name="twitter:title"       content="${htmlEscape(fullTitle)}">
  <meta name="twitter:description" content="${htmlEscape(desc)}">
  <meta name="twitter:image"       content="${ogImage}">

  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" title="LLM-friendly index" href="/llms.txt">
  <link rel="alternate" type="text/markdown" title="LLM full content" href="/llms-full.txt">
  <link rel="alternate" type="application/rss+xml" title="QuizBuffet, new certs and updates" href="/feed.xml">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/android-icon-192x192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon-180x180.png">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="manifest" href="/manifest.json">
  <meta name="apple-mobile-web-app-title" content="QuizBuffet">
  <meta name="msapplication-TileColor" content="#ffffff">
  <meta name="msapplication-TileImage" content="/ms-icon-144x144.png">
  <meta name="msapplication-config" content="/browserconfig.xml">
  <meta name="theme-color" content="#333333">

  <script>document.documentElement.classList.add('js');try{${LOW_DATA_JS}${THEME_HEAD_JS}var c=localStorage.getItem('qb_color')||'white';document.documentElement.dataset.color=c;var cur=localStorage.getItem('qb_cursor')||'pencil';document.documentElement.dataset.cursor=cur;}catch(e){}</script>

  ${buildConsentGtagBlock()}

  <!-- Preload the woff2 files we use above the fold so they're ready before paint and don't cause font-swap CLS. -->
  <link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/playfair-400i-latin.woff2">
  <link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/playfair-600-latin.woff2">
  <!-- IM Fell English SC is styled ONLY by .section-title and .featured-label::after
       (css/style.css, [data-color="buffet"] rules), both classes that exist ONLY on the
       home page. Verified 2026-09-06: a repo-wide search for class="section-title" across
       all 363 generated pages matches only the repo root index.html; the "Exam Domains"
       h2 on a cert page is a bare, unclassed h2 inside #seo-static (itself hidden by the
       html.js #seo-static display:none rule once JS runs), and the domain page's
       sibling-nav/sample-question markup uses seo-domain-pills/seo-sample-star classes,
       not section-title. A prior pass restored this family here on the (unverified) belief
       that section-title appears on these page types; if you can find a real occurrence,
       re-revert with the file/line, but re-verify against the actual generated HTML this
       specific way first, not just the class's existence somewhere in css/style.css. -->
  ${FONT_FACES}
  <link rel="preload" as="style" href="/css/style.min.css" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="/css/style.min.css"></noscript>
  <style>
    #app{min-height:100vh}
    #nav{min-height:88px}
    #cs-marquee{min-height:62px}
    #hero{min-height:360px}
    #featured{min-height:240px}
    #total-badge{min-height:120px}
    @media (max-width:720px){#nav{min-height:96px}#hero{min-height:280px}#total-badge{min-height:140px}}
    body::before,body::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:-1}
    body::before{background-image:radial-gradient(circle,rgba(0,0,0,0.09) 1px,transparent 1px);background-size:44px 44px}
    body::after{background-image:radial-gradient(circle,rgba(0,0,0,0.06) 1px,transparent 1px);background-size:66px 66px;background-position:22px 22px}
    @keyframes bg-pulse-a{0%,100%{opacity:.4}50%{opacity:1}}
    @keyframes bg-pulse-b{0%,100%{opacity:1}50%{opacity:.2}}
  </style>

  <script type="application/ld+json" id="json-ld">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a href="#main-content" class="skip-link">${T('seo.skip')}</a>
  <noscript>
    <div style="background:#1c1c1c;color:#fff;padding:12px 18px;text-align:center;font:14px/1.5 Nunito,system-ui,sans-serif">
      ${T('seo.noscript')}
    </div>
  </noscript>
  <div id="nav" role="navigation" aria-label="${T('seo.navAria')}"></div>
  <main id="main-content">
    <section id="seo-static" class="container container-cs">
    ${(() => {
      const related = pickRelatedLive(cert, allLiveCerts, 3);
      const amazonUrl = amazonSearch(`${cert.code} ${cert.name} study guide exam prep`);
      const udemyUrl = udemyForCert(cert);
      const udemyLabel = cert.udemyCourseUrl
        ? T('common.udemyTopRated', { code: cert.code })
        : T('seo.soon.resUdemy', { code: cert.code });
      const vendorSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(cert.vendor + ' ' + cert.code + ' official exam guide')}`;
      const escSubj = encodeURIComponent(T('seo.soon.mailSubject', { name: cert.name, code: cert.code }));
      const escMail = `mailto:hello@quizbuffet.com?subject=${escSubj}`;

      return `
    <nav class="cs-breadcrumb" aria-label="${T('seo.breadcrumbAria')}"><a href="/">${T('common.home')}</a> <span aria-hidden="true">›</span> ${htmlEscape(cert.name)}</nav>

    <section class="cs-hero">
      <div class="cs-hero-tag">${T('seo.soon.heroTag', { priority })}</div>
      <h1 class="cs-hero-title">${htmlEscape(cert.name)}</h1>
      <p class="cs-hero-meta"><strong translate="no">${htmlEscape(cert.code)}</strong> · ${htmlEscape(cert.vendor)}${cert.category ? ` · ${htmlEscape(cert.category)}` : ''}</p>
      ${cert.tagline ? `<p class="cs-hero-tagline">${htmlEscape(cert.tagline)}</p>` : ''}
    </section>

    <section class="cs-notify" aria-labelledby="cs-notify-h">
      <h2 id="cs-notify-h">${T('seo.soon.notifyTitle')}</h2>
      <p class="cs-notify-pitch">${T('seo.soon.notifyPitch', { code: noTr(htmlEscape(cert.code)) })}</p>
      <form class="cs-notify-form" id="cs-notify-form" action="https://formspree.io/f/REPLACE_WITH_FORMSPREE_ID" method="POST" data-cert="${htmlEscape(cert.slug)}">
        <input type="hidden" name="_subject" value="${T('seo.soon.notifySubject', { name: htmlEscape(cert.name), code: htmlEscape(cert.code) })}">
        <input type="hidden" name="cert_slug" value="${htmlEscape(cert.slug)}">
        <input type="hidden" name="cert_name" value="${htmlEscape(cert.name)}">
        <input type="email" name="email" id="cs-notify-email" required placeholder="${T('seo.soon.emailPlaceholder')}" aria-label="${T('seo.soon.emailAria')}" autocomplete="email">
        <button type="submit" class="cs-notify-btn">${T('seo.soon.notifyBtn')} <span aria-hidden="true">→</span></button>
      </form>
      <p class="cs-notify-fallback">${T('seo.soon.notifyFallback')} <a href="${escMail}">${T('footer.linkContact')}</a></p>
      <p class="cs-notify-status" id="cs-notify-status" role="status" aria-live="polite"></p>
    </section>

    ${cert.about ? `
    <section class="cs-about">
      <h2>${T('seo.soon.aboutTitle')}</h2>
      <p>${htmlEscape(cert.about)}</p>
    </section>
    ` : ''}

    <section class="cs-resources">
      <h2>${T('seo.soon.resourcesTitle')}</h2>
      <ul class="cs-resource-list">
        <li><a href="${vendorSearchUrl}" rel="noopener" target="_blank" data-cs-out="vendor">${T('seo.soon.resVendor', { vendor: htmlEscape(cert.vendor) })}</a> <span class="cs-resource-meta">${T('seo.soon.resSearch')}</span></li>
        <li><a href="${udemyUrl}" rel="sponsored noopener" target="_blank" data-cs-out="udemy">${htmlEscape(udemyLabel)}</a> <span class="cs-resource-meta">${T('seo.soon.resAffiliate')}</span></li>
        <li><a href="${amazonUrl}" rel="sponsored noopener" target="_blank" data-cs-out="amazon">${T('seo.soon.resAmazon', { code: htmlEscape(cert.code) })}</a> <span class="cs-resource-meta">${T('seo.soon.resAffiliate')}</span></li>
        <li><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(cert.code + ' exam prep')}" rel="noopener" target="_blank" data-cs-out="youtube">${T('seo.soon.resYoutube')}</a></li>
      </ul>
    </section>

    ${related.length ? `
    <section class="cs-related">
      <h2>${T('seo.soon.relatedTitle')}</h2>
      <p class="cs-related-pitch">${T('seo.soon.relatedPitch', { code: noTr(htmlEscape(cert.code)) })}</p>
      <div class="cs-related-grid">
        ${related.map(r => `
          <a class="cs-related-card" href="/${r.slug}/" data-cs-out="related">
            <div class="cs-related-name">${htmlEscape(r.name)}</div>
            <div class="cs-related-meta">${htmlEscape(r.code)}${r.vendor ? ` · ${htmlEscape(r.vendor)}` : ''}</div>
          </a>
        `).join('')}
      </div>
    </section>
    ` : ''}

    <p class="cs-back"><a href="/">${T('common.backToAllCerts')}</a></p>

    <script>
      (function () {
        var slug = ${JSON.stringify(cert.slug)};
        var code = ${JSON.stringify(cert.code)};
        function track(name, params) {
          try { if (typeof gtag === 'function') gtag('event', name, params || {}); } catch (e) {}
        }
        track('cs_view', { cert_slug: slug, cert_code: code });

        var form = document.getElementById('cs-notify-form');
        var status = document.getElementById('cs-notify-status');
        if (form) {
          form.addEventListener('submit', function (e) {
            track('cs_notify_signup', { cert_slug: slug, cert_code: code });
            // If the Formspree ID hasn't been set, fall back to mailto so the user still gets through.
            if (form.action.indexOf('REPLACE_WITH_FORMSPREE_ID') !== -1) {
              e.preventDefault();
              var email = document.getElementById('cs-notify-email').value;
              window.location.href = 'mailto:hello@quizbuffet.com?subject=' + ${isEnCert(cert)
                ? `encodeURIComponent('Notify me: ' + ${JSON.stringify(cert.name)} + ' (' + code + ')') + '&body=' + encodeURIComponent('Please notify me when this launches.\\n\\nEmail: ' + email + '\\nCert: ' + slug);`
                : `encodeURIComponent(${jsStr(T('seo.soon.mailSubject', { name: cert.name, code: cert.code }))}) + '&body=' + encodeURIComponent(${jsStr(T('seo.soon.mailBody', { slug: cert.slug })).replace('{email}', "' + email + '")});`}
              if (status) status.textContent = ${jsStr(T('seo.soon.statusMail'))};
              return;
            }
            // Async submit to Formspree so we can show inline confirmation
            e.preventDefault();
            var data = new FormData(form);
            fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
              .then(function (r) {
                if (r.ok) {
                  if (status) status.textContent = ${jsStr(T('seo.soon.statusThanks'))};
                  form.reset();
                } else {
                  if (status) status.textContent = ${jsStr(T('seo.soon.statusFail'))};
                }
              })
              .catch(function () {
                if (status) status.textContent = ${jsStr(T('seo.soon.statusNetwork'))};
              });
          });
        }

        // Track outbound resource and related-cert clicks
        document.querySelectorAll('[data-cs-out]').forEach(function (a) {
          a.addEventListener('click', function () {
            track('cs_outbound_click', { cert_slug: slug, dest: a.getAttribute('data-cs-out'), href: a.href });
          });
        });
      })();
    </script>
      `;
    })()}
    </section>
    <div id="app"></div>
  </main>
  <div id="footer" role="contentinfo"></div>
  <script type="module" src="/js/app.js"></script>
  <script>
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }
  </script>
</body>
</html>
`;
}

// llms.txt: concise, top-level index for AI crawlers (emerging spec, mirrors robots.txt's role for AI).
function buildLlmsTxt(comingSoon) {
  const liveLines = certifications.map(c => {
    const total = c.domains.reduce((s, d) => s + loadDomainQuestions(c.slug, d.slug).length, 0);
    return `- [${c.name} (${c.code})](${SITE}/${c.slug}/): ${c.tagline || 'Free practice test.'}${total ? ` ${total}+ questions.` : ''}`;
  }).join('\n');

  const comingLines = comingSoon.slice(0, 20).map((c, i) =>
    `- [${c.name} (${c.code})](${SITE}/${c.slug}/): coming soon (priority #${i + 1})`
  ).join('\n');

  return `# QuizBuffet

> Free, no-account practice tests for IT, cybersecurity, cloud, healthcare, trades, and finance certifications. Domain-by-domain quizzes with instant feedback and progress tracking saved locally in the browser. Last updated ${TODAY}.

## Available certifications
${liveLines}

## Coming soon
${comingLines}

## Other practice tests
${EXTRA_EXAMS.map(e => `- [${e.name} (${e.vendor})](${SITE}${e.href}): ${e.tagline}. ${t(e.labelKey, {}, 'en')}, free, no account.`).join('\n')}

## Study hubs
- [CPA Exam: all 6 sections](${SITE}/cpa/): hub linking the 3 Core (AUD, FAR, REG) and 3 Discipline (BAR, ISC, TCP) CPA section practice tests.

## Resources
- [Sitemap](${SITE}/sitemap.xml)
- [RSS feed](${SITE}/feed.xml): new cert launches and updates
- [Full content for AI ingestion](${SITE}/llms-full.txt)

## License and citation
QuizBuffet content is free to read and reference. Practice questions are authored for this site. When citing, link to the cert page (e.g., ${SITE}/comptia-security-plus/) rather than copying long passages.
`;
}

// llms-full.txt: long-form dump of cert metadata + sample FAQ entries for AI ingestion.
function buildLlmsFullTxt(comingSoon) {
  const sections = certifications.map(c => {
    const total = c.domains.reduce((s, d) => s + loadDomainQuestions(c.slug, d.slug).length, 0);
    const domainLines = c.domains.map(d => {
      const count = loadDomainQuestions(c.slug, d.slug).length;
      return `- ${d.number ? d.number + ' ' : ''}${d.name}${examWeight(c, d) ? ` (${d.weight}% of exam)` : ''}${count ? `: ${count} questions` : ''}`;
    }).join('\n');
    const faq = pickFaqQuestions(c, 6);
    const faqLines = faq.map(f => `**Q: ${f.question}**\nA: ${f.answer}`).join('\n\n');
    return `## ${c.name} (${c.code})
Vendor: ${c.vendor || 'Unknown'}
URL: ${SITE}/${c.slug}/
Total questions: ${total}

${c.about || c.tagline || ''}

### Domains
${domainLines}

${faqLines ? `### Sample questions\n${faqLines}\n` : ''}`;
  }).join('\n');

  const csList = comingSoon.map((c, i) => `- ${c.name} (${c.code}): ${SITE}/${c.slug}/: priority #${i + 1}`).join('\n');

  return `# QuizBuffet: Full Cert Reference

Last updated: ${TODAY}
Site: ${SITE}

QuizBuffet provides free practice tests for high-demand certifications across IT, cybersecurity, cloud, healthcare, trades, transportation, and finance. All content is browser-based: no signup, no tracking of personal data. Progress is stored in localStorage.

${sections}
${EXTRA_EXAMS.map(e => `## ${e.name}
Vendor: ${e.vendor}
URL: ${SITE}${e.href}

${e.tagline}. ${t(e.labelKey, {}, 'en')}, free, no account.
`).join('\n')}
## Coming soon (in priority order)
${csList}
`;
}

// RSS 2.0 feed: one item per live cert + top coming-soon entries.
// Stable <guid> per cert URL so RSS readers don't re-fire on every rebuild.
function buildRssFeed(comingSoon) {
  const buildDate = new Date().toUTCString();

  const liveItems = [...certifications]
    .map(cert => {
      const total = cert.domains.reduce((s, d) => s + loadDomainQuestions(cert.slug, d.slug).length, 0);
      // Item date: the day the cert went live (`added`) when set, else its first commit.
      // `added` is the real go-live date, so it is the honest pubDate, not a freshness stamp.
      const pub = cert.added || firstPublishDate(cert.slug, `js/data/certifications/${cert.slug}.js`);
      return { cert, total, soon: false, pub };
    })
    // Newest live certs first (later in the index breaks ties)
    .reverse()
    .sort((a, b) => b.pub.localeCompare(a.pub));

  const csItems = comingSoon.slice(0, 10).map((cert, i) => ({ cert, total: 0, soon: true, rank: i + 1 }));

  // Exams with their own section (js/data/certifications/extraExams.js): dated by `added`.
  const extraItems = EXTRA_EXAMS.map(cert => ({ cert, total: 0, soon: false, pub: cert.added }));
  const liveAll = [...liveItems, ...extraItems].sort((a, b) => b.pub.localeCompare(a.pub));

  const items = [...liveAll, ...csItems].map(({ cert, total, soon, rank, pub }) => {
    const url = cert.href ? `${SITE}${cert.href}` : `${SITE}/${cert.slug}/`;
    // Skip the "(CODE)" suffix when the name already ends with it, e.g. "Basic Life Support (BLS)".
    const label = cert.name.includes(`(${cert.code})`) ? cert.name : `${cert.name} (${cert.code})`;
    const title = soon
      ? `${label}, coming soon`
      : cert.labelKey ? `${cert.name}: free ${t(cert.labelKey, {}, 'en').toLowerCase()}`
      : `${label}: ${total} free practice questions`;
    const lead = cert.tagline ? `${cert.tagline.replace(/[.!?]$/, '')}. ` : '';
    const desc = soon
      ? `${lead}Free practice test in development${rank ? ` (priority #${rank})` : ''}.`
      : cert.labelKey ? `${lead}Free, no account needed.`
      : `${lead}${total} questions across ${cert.domains.length} domains. Free, no account needed.`;
    // D1: each item's real first-publish date, not the build timestamp — every item
    // reading as "just published" on every rebuild is exactly the freshness-signal
    // problem this fix is for.
    const itemPubDate = new Date(`${pub || firstPublishDate(cert.slug, `js/data/certifications/${cert.slug}.js`)}T00:00:00Z`).toUTCString();
    return `    <item>
      <title>${htmlEscape(title)}</title>
      <link>${url}</link>
      <description>${htmlEscape(desc)}</description>
      <category>${htmlEscape(cert.vendor || 'Certification')}</category>
      <pubDate>${itemPubDate}</pubDate>
      <guid isPermaLink="true">${url}</guid>
    </item>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet href="/feed.xsl" type="text/xsl"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>QuizBuffet, Free Certification Practice Tests</title>
    <link>${SITE}/</link>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Free, no-account practice tests for IT, cybersecurity, cloud, healthcare, trades, and finance certifications. New cert content and exam-prep updates as they go live.</description>
    <language>en-US</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <ttl>1440</ttl>
${items}
  </channel>
</rss>
`;
}


// ---------------------------------------------------------------------------
// Static pages that are neither cert nor domain: category hubs (E4) and guides (K3).
// They render like coming-soon pages (data-coming-soon="1" keeps #seo-static visible
// and bypasses the SPA router); the nav and footer still hydrate from app.js.
// ---------------------------------------------------------------------------
// Arriving after a side switch (see "The Other Side" in CLAUDE.md): hide the body before the first
// paint, so js/components/sideSwitch/emerge.js can build the page out of the black hole.
const SIDE_HEAD_JS = "try{if(sessionStorage.getItem('qb_side_flip')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var sd=document.documentElement;sd.classList.add('side-bh-in');setTimeout(function(){sd.classList.remove('side-bh-in')},3000);import('/js/components/sideSwitch/emerge.js').then(function(m){m.emerge()})}}catch(e){}";

function buildStaticPageHtml({ url, title, desc, jsonLd, breadcrumbHtml, h1, tagline, bodyHtml, robots = 'index, follow, max-image-preview:large, max-snippet:-1', afterScripts = '', eagerJs = true, ogImage = `${SITE}/icons/og/site.png`, ogImageAlt = '', containerClass = '', htmlLang = 'en', skipText = 'Skip to main content', navAria = 'Main navigation', headExtra = '', heroHtml = '' }) {
  return `<!DOCTYPE html>
<html lang="${htmlLang}" data-coming-soon="1">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${htmlEscape(title)}</title>
  <meta name="description" content="${htmlEscape(desc)}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="${robots}">

  <meta property="og:type"        content="website">
  <meta property="og:site_name"   content="QuizBuffet">
  <meta property="og:title"       content="${htmlEscape(title)}">
  <meta property="og:description" content="${htmlEscape(desc)}">
  <meta property="og:image"       content="${ogImage}">
  <meta property="og:image:width"  content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:type"   content="image/png">${ogImageAlt ? `
  <meta property="og:image:alt"    content="${htmlEscape(ogImageAlt)}">` : ''}
  <meta property="og:url"         content="${url}">${headExtra}

  <meta name="twitter:card"        content="summary_large_image">
  <meta name="twitter:title"       content="${htmlEscape(title)}">
  <meta name="twitter:description" content="${htmlEscape(desc)}">
  <meta name="twitter:image"       content="${ogImage}">

  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="application/rss+xml" title="QuizBuffet, new certs and updates" href="/feed.xml">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon-180x180.png">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="manifest" href="/manifest.json">
  <meta name="theme-color" content="#333333">

  <script>${eagerJs ? "document.documentElement.classList.add('js');" : ''}try{${LOW_DATA_JS}${THEME_HEAD_JS}var c=localStorage.getItem('qb_color')||'white';document.documentElement.dataset.color=c;var cur=localStorage.getItem('qb_cursor')||'pencil';document.documentElement.dataset.cursor=cur;}catch(e){}${SIDE_HEAD_JS}</script>

  ${buildConsentGtagBlock()}

  ${FONT_FACES}
  <link rel="preload" as="style" href="/css/style.min.css" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="/css/style.min.css"></noscript>
  <style>#app{min-height:100vh}#nav{min-height:88px}@media (max-width:720px){#nav{min-height:96px}}html.side-bh-in{background:#04050a!important}html.side-bh-in body{opacity:0!important}</style>

  <script type="application/ld+json" id="json-ld">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <a href="#main-content" class="skip-link">${skipText}</a>
  <div id="nav" role="navigation" aria-label="${navAria}"></div>
  <main id="main-content">
    <section id="seo-static" class="container container-cs${containerClass ? ` ${containerClass}` : ''}">
    ${breadcrumbHtml}
    ${heroHtml || `<section class="cs-hero">
      <h1 class="cs-hero-title">${htmlEscape(h1)}</h1>
      ${tagline ? `<p class="cs-hero-tagline">${htmlEscape(tagline)}</p>` : ''}
    </section>`}
    ${bodyHtml}
    </section>
  </main>
  <div id="footer" role="contentinfo"></div>
  <script type="module" src="/js/app.js"></script>${afterScripts ? `
  ${afterScripts}` : ''}
  <script>if ('serviceWorker' in navigator) { navigator.serviceWorker.register('/sw.js'); }</script>
</body>
</html>
`;
}

// E4: category hub pages at /practice-tests/<category-slug>/
const CATEGORY_COPY = {
  'Cybersecurity': { slug: 'cybersecurity', intro: 'Security certifications are the most requested credentials in IT job postings, and they build on each other: Security+ for the foundation, CySA+ and PenTest+ for defensive and offensive specialties, CISSP for senior roles, and the AWS Security Specialty for cloud. Every question here is exam-style, organized by the official domains and weights, with an explanation for each answer.' },
  'Cloud': { slug: 'cloud', intro: 'AWS and Microsoft Azure certifications are tiered: foundational exams that test concepts, associate exams that test hands-on design and operations, and professional and specialty exams that test judgment across services. Pick your tier, drill the domains in weight order, and use the mixed quiz to simulate the real exam.' },
  'Networking': { slug: 'networking', intro: 'Network+, CCNA, and the AWS Advanced Networking Specialty share a core of subnetting, routing, switching, and troubleshooting, then diverge into vendor specifics. These practice tests follow each exam\'s published objectives so you can see exactly where your gaps are.' },
  'IT Foundations': { slug: 'it-foundations', intro: 'A+ Core 1 and Core 2 and the entry-level fundamentals exam are where most IT careers start. The questions cover hardware, operating systems, networking basics, security basics, and troubleshooting, in the same proportions as the real exams.' },
  'Data & AI': { slug: 'data-and-ai', intro: 'Data and AI certifications from AWS and CompTIA test whether you can prepare data, build and deploy models, and govern them responsibly. These practice tests are organized by each exam\'s domains so the time you spend matches the exam\'s weighting.' },
  'IT Service Management': { slug: 'it-service-management', intro: 'ITIL 4 Foundation tests vocabulary and concepts more than hands-on skill: the service value system, the four dimensions, guiding principles, and the practices. The questions here are written in the same style as the 40-question Foundation exam.' },
  'Project Management': { slug: 'project-management', intro: 'CompTIA Project+ covers the project life cycle, tools, documentation, and governance without the experience requirements of PMP. Six Sigma Green Belt (ASQ CSSGB) covers DMAIC improvement projects, from the charter and measurement through statistics, experiments, and control plans. Use these questions to learn the vocabulary and the phase-by-phase logic each exam expects.' },
  'Healthcare': { slug: 'healthcare', intro: 'CPR and AED for lay rescuers and BLS for healthcare providers follow the American Heart Association guidelines: compressions, ventilations, AED use, choking relief, and team resuscitation. These practice tests cover the written portion of each course.' },
  'Safety': { slug: 'safety', intro: 'OSHA 10 and OSHA 30 for construction and the OSHA forklift standard test hazard recognition: the Focus Four, PPE, health hazards, and safe equipment operation. The questions follow the course outlines and the regulation text.' },
  'Transportation': { slug: 'transportation', intro: 'The CDL Class A written tests cover general knowledge, air brakes, and combination vehicles. These practice questions follow the FMCSA-based state manuals so the wording matches what you will see at the DMV.' },
  'Aviation': { slug: 'aviation', intro: 'The FAA Part 107 remote pilot test covers regulations, airspace, weather, loading and performance, operations, and decision-making. These questions follow the FAA airman certification standards for the exam.' },
  'Real Estate': { slug: 'real-estate', intro: 'The real estate salesperson exam combines a national portion on principles, contracts, finance, and agency with a state portion on law and practice. These practice tests cover both, currently for Georgia.' },
  'Mortgage': { slug: 'mortgage', intro: 'The NMLS SAFE MLO national test covers federal mortgage law, general mortgage knowledge, origination activities, ethics, and the Uniform State Content. These questions follow the NMLS content outline.' },
  'Accounting': { slug: 'accounting', intro: 'The QuickBooks Online ProAdvisor certification tests hands-on knowledge of the software: setup, lists, sales, purchases, banking, reports, and payroll. These practice questions are organized by the certification modules.' },
  'Finance': { slug: 'finance', intro: 'The CPA Exam has three core sections, AUD, FAR, and REG, and a discipline section you choose: BAR, ISC, or TCP. Each is four hours with multiple-choice questions and task-based simulations. These practice tests follow the AICPA blueprints.' },
  'Fitness': { slug: 'fitness', intro: 'The NASM CPT exam covers the applied sciences, assessment, program design, exercise technique, client relations, and professional responsibility. These questions follow NASM\'s six domains and their weights.' },
  'Beauty': { slug: 'beauty', intro: 'State board exams for cosmetology, barbering, tattooing, and micropigmentation follow the NIC national theory blueprints: infection control, anatomy and chemistry, and the services themselves. These practice tests cover the written portion; the practical is separate.' },
};
function categorySlug(cat) { return (CATEGORY_COPY[cat] || {}).slug || cat.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

function buildCategoryPages(certs, perCert) {
  const groups = new Map();
  for (const c of certs) {
    const cat = LIVE_CATEGORY_MAP[c.slug] || c.category || 'Other';
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(c);
  }
  const written = [];
  for (const [cat, list] of groups) {
    const slug = categorySlug(cat);
    const url = `${SITE}/practice-tests/${slug}/`;
    const total = list.reduce((n, c) => n + (perCert[c.slug] || 0), 0);
    const copy = (CATEGORY_COPY[cat] || {}).intro || `Free practice tests for ${cat} certifications, organized by exam domain with an explanation for every answer.`;
    const title = clipText(`Free ${cat} Practice Tests: ${list.length} Certification${list.length === 1 ? '' : 's'}`, 60);
    const desc = clipText(`Free ${cat.toLowerCase()} certification practice tests online: ${total.toLocaleString()} exam-style questions across ${list.length} certification${list.length === 1 ? '' : 's'}, organized by exam domain, with explanations. No signup.`, 155);
    const items = list.map(c => `
      <li class="cat-cert">
        <a href="/${c.slug}/"><strong>${htmlEscape(c.seoName || c.name)}</strong> practice test</a>
        <span class="cat-cert-meta">${htmlEscape(c.code)} · ${(perCert[c.slug] || 0).toLocaleString()} questions · ${c.domains.length} domains</span>
        ${c.tagline ? `<p class="cat-cert-tagline">${htmlEscape(c.tagline)}</p>` : ''}
      </li>`).join('');
    const jsonLd = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', 'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` },
        { '@type': 'ListItem', 'position': 2, 'name': 'Practice Tests by Category', 'item': `${SITE}/practice-tests/` },
        { '@type': 'ListItem', 'position': 3, 'name': `${cat} Practice Tests`, 'item': url } ] },
      { '@type': 'CollectionPage', 'name': title, 'description': desc, 'url': url, 'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` }, 'publisher': ORG,
        'mainEntity': { '@type': 'ItemList', 'itemListElement': list.map((c, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': `${c.seoName || c.name} Practice Test`, 'url': `${SITE}/${c.slug}/` })) } } ] };
    const body = `
    <section class="cs-about">
      <p>${htmlEscape(copy)}</p>
      <p>${list.length} certification${list.length === 1 ? '' : 's'}, ${total.toLocaleString()} free questions. Every practice test is free, needs no account, and saves your progress in your own browser.</p>
    </section>
    <section class="cs-about">
      <h2>${htmlEscape(cat)} practice tests</h2>
      <ul class="cat-cert-list">${items}
      </ul>
    </section>
    <section class="cs-about">
      <p class="cs-back"><a href="/practice-tests/">All categories</a> · <a href="/">All certifications</a></p>
    </section>`;
    const html = buildStaticPageHtml({ url, title, desc, jsonLd, h1: `Free ${cat} Practice Tests`, tagline: `${list.length} certification${list.length === 1 ? '' : 's'}, ${total.toLocaleString()} questions, organized by exam domain. No account, no paywall.`, bodyHtml: body,
      breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">›</span> <a href="/practice-tests/">Practice Tests</a> <span aria-hidden="true">›</span> ${htmlEscape(cat)}</nav>` });
    const dir = path.join(ROOT, 'practice-tests', slug); fs.mkdirSync(dir, { recursive: true });
    writeClean(path.join(dir, 'index.html'), html);
    written.push({ cat, slug, url, count: list.length, total });
  }
  // index page
  const idxUrl = `${SITE}/practice-tests/`;
  const idxTitle = 'Free Certification Practice Tests by Category';
  const idxDesc = clipText(`Browse ${certs.length} free certification practice tests by category: cybersecurity, cloud, networking, healthcare, safety, trades, finance, and more. No signup.`, 155);
  const idxBody = `
    <section class="cs-about">
      <p>Every practice test on QuizBuffet is free, organized by the official exam domains, and explains every answer. Pick a category to see the certifications it covers.</p>
      <ul class="cat-cert-list">${written.sort((a, b) => b.count - a.count || a.cat.localeCompare(b.cat)).map(w => `
        <li class="cat-cert"><a href="/practice-tests/${w.slug}/"><strong>${htmlEscape(w.cat)}</strong> practice tests</a> <span class="cat-cert-meta">${w.count} certification${w.count === 1 ? '' : 's'} · ${w.total.toLocaleString()} questions</span></li>`).join('')}${EXTRA_EXAMS.map(e => `
        <li class="cat-cert"><a href="${e.href}"><strong>${htmlEscape(e.name)}</strong> practice test</a> <span class="cat-cert-meta">${htmlEscape(e.category)} · ${htmlEscape(e.vendor)} · ${htmlEscape(t(e.labelKey, {}, 'en'))}</span></li>`).join('')}
      </ul>
    </section>`;
  const idxLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [ { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` }, { '@type': 'ListItem', 'position': 2, 'name': 'Practice Tests by Category', 'item': idxUrl } ] },
    { '@type': 'CollectionPage', 'name': idxTitle, 'description': idxDesc, 'url': idxUrl, 'publisher': ORG,
      'mainEntity': { '@type': 'ItemList', 'itemListElement': [...written.map(w => ({ name: `${w.cat} Practice Tests`, url: w.url })), ...EXTRA_EXAMS.map(e => ({ name: `${e.name} Practice Test`, url: `${SITE}${e.href}` }))]
        .map((x, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': x.name, 'url': x.url })) } } ] };
  fs.mkdirSync(path.join(ROOT, 'practice-tests'), { recursive: true });
  writeClean(path.join(ROOT, 'practice-tests', 'index.html'), buildStaticPageHtml({ url: idxUrl, title: idxTitle, desc: idxDesc, jsonLd: idxLd, h1: 'Practice Tests by Category', tagline: `${certs.length} certifications across ${written.length} categories.`, bodyHtml: idxBody,
    breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">›</span> Practice Tests</nav>` }));
  return written;
}

// K3: guides at /guides/<slug>/ from content/guides/*.json
function loadGuides() {
  const dir = path.join(ROOT, 'content', 'guides');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))
    .sort((a, b) => (b.published || '').localeCompare(a.published || ''));
}
function buildGuidePages(guides, certs) {
  const bySlug = new Map(certs.map(c => [c.slug, c]));
  for (const g of guides) {
    const url = `${SITE}/guides/${g.slug}/`;
    const modified = lastCommitDate(`content/guides/${g.slug}.json`);
    const related = (g.related || []).map(slug => bySlug.get(slug)).filter(Boolean);
    const relatedHtml = related.length ? `
    <section class="cs-about">
      <h2>Practice for this exam</h2>
      <ul class="cat-cert-list">${related.map(c => `
        <li class="cat-cert"><a href="/${c.slug}/"><strong>${htmlEscape(c.seoName || c.name)}</strong> practice test</a> <span class="cat-cert-meta">${htmlEscape(c.code)} · ${c.domains.length} domains</span></li>`).join('')}
      </ul>
    </section>` : '';
    const jsonLd = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', 'itemListElement': [ { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` }, { '@type': 'ListItem', 'position': 2, 'name': 'Guides', 'item': `${SITE}/guides/` }, { '@type': 'ListItem', 'position': 3, 'name': g.title, 'item': url } ] },
      { '@type': 'Article', 'headline': g.title, 'description': g.description, 'url': url, 'datePublished': g.published, 'dateModified': modified, 'inLanguage': 'en-US', 'image': `${SITE}/icons/og/site.png`, 'author': ORG, 'publisher': { ...ORG, 'logo': { '@type': 'ImageObject', 'url': `${SITE}/favicon-96x96.png` } }, 'mainEntityOfPage': { '@type': 'WebPage', '@id': url } } ] };
    const body = `
    <article class="cs-about guide-body">
      <p class="cert-byline">${bylineHtml(modified, g.published)}</p>
      ${g.body}
    </article>
    ${relatedHtml}
    <section class="cs-about"><p class="cs-back"><a href="/guides/">All guides</a> · <a href="/">All certifications</a></p></section>`;
    const dir = path.join(ROOT, 'guides', g.slug); fs.mkdirSync(dir, { recursive: true });
    writeClean(path.join(dir, 'index.html'), buildStaticPageHtml({ url, title: clipText(g.title, 60), desc: clipText(g.description, 155), jsonLd, h1: g.title, tagline: g.description, bodyHtml: body,
      breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">›</span> <a href="/guides/">Guides</a> <span aria-hidden="true">›</span> ${htmlEscape(g.title)}</nav>` }));
  }
  const idxUrl = `${SITE}/guides/`;
  const idxTitle = 'Certification Study Guides';
  const idxDesc = 'Plain-English guides to certification exams: how hard they are, what they cost, how to get certified, and how to study with free practice tests.';
  const idxBody = `
    <section class="cs-about">
      <ul class="cat-cert-list">${guides.map(g => `
        <li class="cat-cert"><a href="/guides/${g.slug}/"><strong>${htmlEscape(g.title)}</strong></a><p class="cat-cert-tagline">${htmlEscape(g.description)}</p></li>`).join('')}
      </ul>
    </section>`;
  const idxLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [ { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` }, { '@type': 'ListItem', 'position': 2, 'name': 'Guides', 'item': idxUrl } ] },
    { '@type': 'CollectionPage', 'name': idxTitle, 'description': idxDesc, 'url': idxUrl, 'publisher': ORG } ] };
  fs.mkdirSync(path.join(ROOT, 'guides'), { recursive: true });
  writeClean(path.join(ROOT, 'guides', 'index.html'), buildStaticPageHtml({ url: idxUrl, title: idxTitle, desc: idxDesc, jsonLd: idxLd, h1: 'Study Guides', tagline: 'How hard each exam is, what it costs, and how to prepare.', bodyHtml: idxBody,
    breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">›</span> Guides</nav>` }));
}

function buildSitemap(comingSoon) {
  const urls = [{ loc: `${SITE}/`, priority: '1.0', changefreq: 'weekly', lastmod: lastCommitDate('index.html') }];
  // CPA hub: a hand-built static landing at /cpa/ that links the 6 CPA section
  // certs (3 Core + 1 Discipline). Not a cert in the data model, so register its
  // sitemap entry here so it survives every build:seo run.
  urls.push({ loc: `${SITE}/cpa/`, priority: '0.7', changefreq: 'monthly', lastmod: lastCommitDate('cpa/index.html') });
  // Privacy & cookie policy: hand-built static page, not a cert. Register here
  // so it survives every build:seo run and stays in the sitemap.
  urls.push({ loc: `${SITE}/privacy/`, priority: '0.1', changefreq: 'yearly', lastmod: lastCommitDate('privacy/index.html') });
  urls.push({ loc: `${SITE}/about/`, priority: '0.5', changefreq: 'yearly', lastmod: lastCommitDate('about/index.html') });
  urls.push({ loc: `${SITE}/toefl/`, priority: '0.8', changefreq: 'monthly', lastmod: lastCommitDate('scripts/build-toefl.mjs') });
  urls.push({ loc: `${SITE}/toefl/practice-test/`, priority: '0.8', changefreq: 'monthly', lastmod: lastCommitDate('data/toefl/test-1') });
  urls.push({ loc: `${SITE}/practice-tests/`, priority: '0.7', changefreq: 'monthly', lastmod: lastCommitDate('scripts/build-seo.mjs') });
  urls.push({ loc: `${SITE}/site-map/`, priority: '0.4', changefreq: 'monthly', lastmod: maxDate(maxDate(lastCommitDate('scripts/build-site-map.mjs'), lastCommitDate('data/coming-soon.json')), lastCommitDate('js/data/certifications/_manifest.js')) });
  for (const cat of new Set(certifications.map(c => LIVE_CATEGORY_MAP[c.slug] || c.category || 'Other'))) {
    urls.push({ loc: `${SITE}/practice-tests/${categorySlug(cat)}/`, priority: '0.7', changefreq: 'monthly', lastmod: lastCommitDate('scripts/build-seo.mjs') });
  }
  const guideList = loadGuides();
  if (guideList.length) urls.push({ loc: `${SITE}/guides/`, priority: '0.6', changefreq: 'weekly', lastmod: lastCommitDate('content/guides') });
  for (const g of guideList) urls.push({ loc: `${SITE}/guides/${g.slug}/`, priority: '0.6', changefreq: 'monthly', lastmod: lastCommitDate(`content/guides/${g.slug}.json`) });
  urls.push({ loc: `${SITE}/daily/`, priority: '0.7', changefreq: 'monthly', lastmod: lastCommitDate('scripts/build-daily.mjs') });
  urls.push({ loc: `${SITE}/teachers/`, priority: '0.6', changefreq: 'monthly', lastmod: lastCommitDate('scripts/build-teachers.mjs') });
  urls.push({ loc: `${SITE}/subnetting/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-subnetting.mjs'), lastCommitDate('js/data/ports.js'), lastCommitDate('js/data/subnetting.js')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/`, priority: '0.7', changefreq: 'weekly', lastmod: maxDate(lastCommitDate('scripts/build-other-side.mjs'), lastCommitDate('js/data/otherSide.js')) });
  urls.push({ loc: `${SITE}/skills/detective/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-detective.mjs'), lastCommitDate('data/detective/cases.json'), lastCommitDate('scripts/lib/checkDetective.mjs')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/anatomy/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-anatomy.mjs'), lastCommitDate('js/data/anatomy.js'), lastCommitDate('icons/anatomy')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/knots/`, priority: '0.6', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-knots.mjs'), lastCommitDate('scripts/lib/knotFigSrc.mjs'), lastCommitDate('js/data/knots.js')].sort().pop() });
  urls.push({ loc: `${SITE}/iq-test/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-army-test.mjs'), lastCommitDate('data/army-test/src'), lastCommitDate('js/data/armyTest.js')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/piano/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-piano.mjs'), lastCommitDate('js/data/piano.js'), lastCommitDate('js/pages/piano')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/periodic-table/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-periodic-table.mjs'), lastCommitDate('js/data/elements.js'), lastCommitDate('js/data/periodicTable.js')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/famous-words/`, priority: '0.7', changefreq: 'monthly', lastmod: famousWordsLastmod(lastCommitDate) });
  urls.push({ loc: `${SITE}/skills/shorthand/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-shorthand.mjs'), lastCommitDate('js/data/shorthand.js'), lastCommitDate('js/pages/shorthand')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/drawing/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-drawing.mjs'), lastCommitDate('js/data/spencerGlyphs.js'), lastCommitDate('js/data/drawing.js')].sort().pop() });
  urls.push({ loc: `${SITE}/mental-math/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-mental-math.mjs'), lastCommitDate('data/mental-math/ray.json'), lastCommitDate('js/data/mentalMath.js')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/morse/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-morse.mjs'), lastCommitDate('js/data/morse.js'), lastCommitDate('js/pages/morse')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/maps/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-maps.mjs'), lastCommitDate('data/maps'), lastCommitDate('js/data/maps.js')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/manners/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-manners.mjs'), lastCommitDate('data/manners/scenarios.json'), lastCommitDate('js/data/manners.js')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/constellations/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-sky.mjs'), lastCommitDate('data/sky/src'), lastCommitDate('js/data/sky.js')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/chess/`, priority: '0.7', changefreq: 'monthly', lastmod: [lastCommitDate('scripts/build-chess.mjs'), lastCommitDate('js/data/chess.js'), lastCommitDate('js/pages/chess')].sort().pop() });
  urls.push({ loc: `${SITE}/skills/flags/`, priority: '0.7', changefreq: 'monthly', lastmod: flagsLastmod(lastCommitDate) });
  urls.push({ loc: `${SITE}/skills/typing/`, priority: '0.7', changefreq: 'monthly', lastmod: typingLastmod(lastCommitDate) });
  urls.push({ loc: `${SITE}/college/`, priority: '0.6', changefreq: 'monthly', lastmod: maxDate(lastCommitDate('scripts/build-college.mjs'), lastCommitDate('data/college.json')) });
  for (const b of BOOKING_URLS) urls.push({ loc: b.loc, priority: '0.6', changefreq: 'monthly', lastmod: b.lastmod });
  for (const a of ACRONYM_URLS) urls.push({ loc: a.loc, priority: '0.5', changefreq: 'monthly', lastmod: a.lastmod });
  for (const v of VERSUS_URLS) urls.push({ loc: v.loc, priority: '0.6', changefreq: 'monthly', lastmod: v.lastmod });
  for (const loc of ROADMAP_URLS) urls.push({ loc, priority: '0.6', changefreq: 'monthly', lastmod: maxDate(lastCommitDate('data/roadmaps.json'), lastCommitDate('scripts/build-roadmaps.mjs')) });
  for (const cert of certifications) {
    // Tally questions across all domains. Certs with zero questions are scaffolds,
    // the page carries noindex (see buildCertHtml) so don't advertise them in the sitemap.
    let certTotal = 0;
    const domainCounts = cert.domains.map(d => {
      const n = loadDomainQuestions(cert.slug, d.slug).length;
      certTotal += n;
      return { slug: d.slug, n };
    });
    if (certTotal === 0) continue;
    const certModified = maxDate(maxDate(lastCommitDate(`data/certifications/${cert.slug}`), lastCommitDate(`js/data/certifications/${cert.slug}.js`)), DATED_SWITCH.get(cert.slug) || '');
    urls.push({ loc: `${SITE}/${cert.slug}/`, priority: '0.8', changefreq: 'monthly', lastmod: certModified });
    for (const d of domainCounts) {
      if (d.n > 0) {
        urls.push({ loc: `${SITE}/${cert.slug}/${d.slug}/`, priority: '0.6', changefreq: 'monthly', lastmod: lastCommitDate(`data/certifications/${cert.slug}/${d.slug}.json`) });
      }
    }
  }
  // Coming-soon pages carry <meta robots="noindex">: exclude from sitemap to avoid
  // mixed signals to Google (sitemap inclusion = "index me", noindex = "don't").
  // When a cert flips live, its sitemap entry comes back through the live-cert loop above.
  const body = urls.map(u =>
    `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

// Rewrite the drift-prone parts of the root index.html so the home page stays in
// sync as certs are added/removed: title + meta description count, og/twitter
// equivalents, the WebApplication.offers.offerCount, the FAQ "which certifications"
// answer, and the ItemList entries in the JSON-LD @graph.
function updateHomeIndex(certs) {
  const homePath = path.join(ROOT, 'index.html');
  if (!fs.existsSync(homePath)) return;
  let html = fs.readFileSync(homePath, 'utf8');
  const n = certs.length;

  // Sort alphabetically by cert.name so the order is stable and predictable
  const sorted = [...certs].sort((a, b) => a.name.localeCompare(b.name));

  // 1. Meta description + og/twitter description strings that include the cert count.
  // The <title>/og:title/twitter:title (B7) no longer embed a live count, so there is
  // nothing to sync there.
  html = html.replace(/Free practice tests for \d+ certifications:/g, `Free practice tests for ${n} certifications:`);

  // 1a. Home first screen (search, Popular tests, numbers row): same markup as the in-app home shell
  // (js/components/homeFirst/), with this build's counts.
  html = html.replace(/(<!-- BEGIN home-first -->)[\s\S]*?(<!-- END home-first -->)/, (m, a, b) => `${a}${homeFirstHtml({ questions: grandTotal, tests: n, skills: OTHER_SIDE.GAMES.filter(g => g.href).length })}\n        ${b}`);
  // The first screen's rules, copied from the marked block of css/style.css, so it is styled in the
  // first paint (style.min.css loads async; without this it drew unstyled and jumped, CLS 0.27).
  const firstCss = fs.readFileSync(path.join(ROOT, 'css', 'style.css'), 'utf8').match(/\/\* BEGIN home-first-css[^*]*\*\/([\s\S]*?)\/\* END home-first-css \*\//);
  if (!firstCss) throw new Error('css/style.css has no home-first-css block');
  const firstMin = firstCss[1].replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,>])\s*/g, '$1').trim();
  html = html.replace(/(<!-- BEGIN home-first-css -->)[\s\S]*?(<!-- END home-first-css -->)/, (m, a, b) => `${a}<style>${firstMin}</style>${b}`);
  // 1b. Pre-rendered hero stats (LCP optimization: see <div id="app"> in index.html).
  // Keep the static numbers in sync with the live count so they don't bounce when
  // counts.json arrives at runtime.
  html = html.replace(
    /(data-stat="questions">)[\d,]+(<\/span>)/,
    `$1${grandTotal.toLocaleString()}$2`
  );
  html = html.replace(
    /(data-stat="certs">)\d+(<\/span>)/,
    `$1${n}$2`
  );
  html = html.replace(
    /(data-stat="skills">)\d+(<\/span>)/,
    `$1${OTHER_SIDE.GAMES.filter(g => g.href).length}$2`
  );

  // 2. Patch the JSON-LD block by parsing it, updating the drift-prone nodes, and re-stringifying
  const ldRegex = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/;
  const m = html.match(ldRegex);
  if (!m) return;

  let data;
  try {
    data = JSON.parse(m[2]);
  } catch (e) {
    console.warn('  ! index.html JSON-LD did not parse: skipping home auto-update');
    return;
  }

  for (const node of (data['@graph'] || [])) {
    // WebApplication.offers.offerCount
    if (node['@type'] === 'WebApplication' && node.offers) {
      node.offers.offerCount = String(n);
    }
    // FAQ "Which certifications does QuizBuffet cover?" answer
    if (node['@type'] === 'FAQPage') {
      for (const q of (node.mainEntity || [])) {
        if (q.name === 'Which certifications does QuizBuffet cover?') {
          q.acceptedAnswer.text = buildCertCoverageText(sorted);
        }
      }
    }
    // Full ItemList
    if (node['@type'] === 'ItemList') {
      // Live certs plus the exams with their own section (extraExams.js), one alphabetical list.
      // Test groups: a non-lead member is left out (the lead's card stands for the group).
      node.itemListElement = [...sorted.filter(c => !hiddenOnHome(c, certs)), ...EXTRA_EXAMS].sort((a, b) => a.name.localeCompare(b.name)).map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.href || (c.seoName || c.name).includes(`(${c.code})`) ? `${c.seoName || c.name} Practice Test` : `${c.seoName || c.name} Practice Test (${c.code})`,
        url: c.href ? `${SITE}${c.href}` : `${SITE}/${c.slug}/`,
      }));
    }
  }

  const newLd = JSON.stringify(data, null, 2);
  html = html.replace(ldRegex, `$1\n  ${newLd}\n  $3`);

  // 2b. Visible FAQ rendered from the same FAQPage node, so the on-page text and the
  // schema never drift (Google requires FAQ schema content to be visible on the page).
  const faqNode = (data['@graph'] || []).find(n => n['@type'] === 'FAQPage');
  const faqRegex = /(<!-- BEGIN home-faq -->)[\s\S]*?(<!-- END home-faq -->)/;
  if (faqNode && faqRegex.test(html)) {
    const items = (faqNode.mainEntity || []).map(q =>
      `          <details class="home-faq-item"><summary>${htmlEscape(q.name)}</summary><p>${htmlEscape(q.acceptedAnswer?.text || '')}</p></details>`
    ).join('\n');
    html = html.replace(faqRegex, `$1\n${items}\n          $2`);
  }
  // Home banner slot: same markup as the in-app home shell (js/components/homeBanner/), plus the
  // inline script that reveals the dated slides before first paint. Empty between the markers
  // when js/data/homeSlides.js lists no slide.
  html = html.replace(/(<!-- BEGIN home-banner -->)[\s\S]*?(<!-- END home-banner -->)/, (m, a, b) => `${a}${homeBannerHtml({ inlineScript: true })}\n        ${b}`);
  // Module preload hints for the home page's static import graph (see scripts/lib/modulePreloads.mjs).
  html = html.replace(/(<!-- BEGIN home-preloads -->)[\s\S]*?(<!-- END home-preloads -->)/, (m, a, b) => `${a}\n${modulePreloadsHtml(ROOT, ['js/app.js', 'js/pages/home/initHome.js'])}\n  ${b}`);
  // Home jumbotron (the ways-to-study screen under the hero): same markup as the in-app home shell
  // (js/components/jumbotron/), with this build's counts in its ticker.
  html = html.replace(/(<!-- BEGIN home-os -->)[\s\S]*?(<!-- END home-os -->)/, (m, a, b) => `${a}${otherSidePromoHtml()}\n        ${b}`);
  html = html.replace(/(<!-- BEGIN home-jumbo -->)[\s\S]*?(<!-- END home-jumbo -->)/, (m, a, b) => `${a}${jumbotronHtml({ total: grandTotal, tests: n })}\n        ${b}`);

  // 3. Static, crawlable cert grid inside #cert-list (S2/E1). The SPA replaces it with the
  // richer card grid on hydrate; the static markup is what Googlebot and no-JS readers get.
  const gridRegex = /(<!-- BEGIN home-cert-grid -->)[\s\S]*?(<!-- END home-cert-grid -->)/;
  if (gridRegex.test(html)) {
    html = html.replace(gridRegex, `$1\n${buildHomeCertGrid(sorted.filter(c => !hiddenOnHome(c, certs)))}\n        $2`);
  } else {
    console.warn('  ! index.html has no home-cert-grid markers: static grid not injected');
  }

  // Site-wide 1200x630 OG image (J1 for the hand-built pages).
  writeOgImage(path.join(ROOT, 'icons', 'og', 'site.svg'), buildSiteOgSvg(n, grandTotal)).catch(e => console.warn('  ! site OG png', e.message));
  html = html.replace(/(property="og:image"\s+content=")[^"]+(")/, `$1${SITE}/icons/og/site.png$2`)
             .replace(/(name="twitter:image"\s+content=")[^"]+(")/, `$1${SITE}/icons/og/site.png$2`);
  if (!/og:image:width/.test(html)) {
    html = html.replace(/(<meta property="og:image"\s+content="[^"]+">)/, `$1\n  <meta property="og:image:width"  content="1200">\n  <meta property="og:image:height" content="630">\n  <meta property="og:image:type"   content="image/png">`);
  }

  writeClean(homePath, html);
}

// Group live certs by category and emit plain links with question counts.
function buildHomeCertGrid(certs) {
  let perCert = {};
  try { perCert = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'counts.json'), 'utf8')).perCert || {}; } catch {}
  const groups = new Map();
  for (const c of certs) {
    const cat = LIVE_CATEGORY_MAP[c.slug] || c.category || 'Other';
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(c);
  }
  // Categories that have a hub page under /practice-tests/ (every category with a live cert).
  const hubCats = new Set(groups.keys());
  // Exams with their own section (extraExams.js): listed like a cert, linked to their own page.
  for (const e of EXTRA_EXAMS) {
    if (!groups.has(e.category)) groups.set(e.category, []);
    groups.get(e.category).push(e);
  }
  const order = ['Cybersecurity', 'Cloud', 'Networking', 'IT Foundations', 'Data & AI', 'IT Service Management', 'Project Management', 'Healthcare', 'Safety', 'Transportation', 'Aviation', 'Real Estate', 'Mortgage', 'Accounting', 'Finance', 'Fitness', 'Beauty', 'Trades', 'Language'];
  const cats = [...groups.keys()].sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
  });
  return cats.map(cat => `        <section class="home-cat">
          <h3 class="home-cat-title">${hubCats.has(cat) ? `<a href="/practice-tests/${categorySlug(cat)}/">${htmlEscape(cat)} practice tests</a>` : `${htmlEscape(cat)} practice tests`}</h3>
          <ul class="home-cert-links">
${groups.get(cat).map(c => {
    const n = perCert[c.slug];
    const name = c.seoName || c.name;
    if (c.href) return `            <li><a href="${c.href}">${htmlEscape(name)} practice test</a> <span class="home-cert-count">${htmlEscape(t(c.labelKey, {}, 'en'))}</span></li>`;
    return `            <li><a href="/${c.slug}/">${htmlEscape(name)} practice test</a>${n ? ` <span class="home-cert-count">${n.toLocaleString()} questions</span>` : ''}</li>`;
  }).join('\n')}
          </ul>
        </section>`).join('\n');
}

function shortCertNameForListing(cert) {
  return cert.name
    .replace(/^AWS Certified |^Microsoft |^CompTIA |^Cisco /i, '')
    .replace(/\s*\([^)]+\)\s*$/, '')   // strip trailing parenthetical, e.g. " (BLS)"
    .replace(/–|—/g, '-')
    .trim();
}

function buildCertCoverageText(sortedCerts) {
  // Plain-English summary by category with counts. The old vendor + exam-code list
  // (e.g. "AWS (ANS-C01, AIF-C01, ...)") was an unreadable wall of codes.
  const byCat = new Map();
  for (const c of sortedCerts) {
    const cat = LIVE_CATEGORY_MAP[c.slug] || c.category || 'Other';
    byCat.set(cat, (byCat.get(cat) || 0) + 1);
  }
  const cats = [...byCat.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const parts = cats.map(([cat, n]) => `${cat} (${n})`);
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')}, and ${parts[parts.length - 1]}` : parts[0];
  return `QuizBuffet covers ${sortedCerts.length} live certifications in ${cats.length} categories: ${list}. ` +
    `That includes CompTIA, AWS, Microsoft Azure, Cisco, ISC2, PMI, the CPA exam, OSHA, and state licensing exams. ` +
    `Browse every one by category on the Categories page. ` +
    EXTRA_EXAMS.map(e => `There is also a free ${t(e.labelKey, {}, 'en').toLowerCase()} for the ${e.name}. `).join('') +
    `More are in development.`;
}

// Main
let generated = 0;
const perCertCounts = {};
const perDomainCounts = {};
let grandTotal = 0;
let domainGenerated = 0;
let shellGenerated = 0;
for (const cert of certifications) {
  const dir = path.join(ROOT, cert.slug);
  fs.mkdirSync(dir, { recursive: true });
  writeTitled(path.join(dir, 'index.html'), `/${cert.slug}/`, buildCertHtml(cert, { acronyms: await loadAcronyms(cert.slug), services: await loadServices(cert.slug) }));
  await writeOgImage(path.join(ROOT, 'icons', 'og', `${cert.slug}.svg`), buildOgSvg(cert));
  // Tally questions and generate a static page per domain (fixes 404s on domain quiz URLs)
  let n = 0;
  const domMap = {};
  for (const dom of cert.domains) {
    const qs = loadDomainQuestions(cert.slug, dom.slug);
    n += qs.length;
    domMap[dom.slug] = qs.length;
    const domDir = path.join(dir, dom.slug);
    fs.mkdirSync(domDir, { recursive: true });
    writeTitled(path.join(domDir, 'index.html'), `/${cert.slug}/${dom.slug}/`, await buildDomainHtml(cert, dom, qs));
    await writeOgImage(path.join(ROOT, 'icons', 'og', `${cert.slug}-${dom.slug}.svg`), buildDomainOgSvg(cert, dom));
    domainGenerated++;
    fs.mkdirSync(path.join(domDir, 'quiz'), { recursive: true });
    writeTitled(path.join(domDir, 'quiz', 'index.html'), `/${cert.slug}/${dom.slug}/quiz/`, buildDomainQuizShellHtml(cert, dom, qs.length));
    shellGenerated++;
  }
  if (['party', 'progress', 'daily', 'embed', 'class', 'teachers', 'subnetting', 'typing', 'skills', 'mental-math', 'iq-test', 'periodic-table', 'morse', 'detective', 'shorthand', 'constellations', 'drawing', 'flags', 'anatomy', 'knots', VS_DIR, ACRO_PAGE.SLUG].includes(cert.slug)) throw new Error(`${cert.slug}: this slug collides with an SPA route`);
  if (cert.domains.some(d => d.slug === 'mix')) throw new Error(`${cert.slug}: a domain slug "mix" collides with the mixed-quiz route`);
  fs.mkdirSync(path.join(dir, 'mix'), { recursive: true });
  writeTitled(path.join(dir, 'mix', 'index.html'), `/${cert.slug}/mix/`, buildMixQuizShellHtml(cert));
  shellGenerated++;
  perCertCounts[cert.slug] = n;
  perDomainCounts[cert.slug] = domMap;
  grandTotal += n;
  console.log(`  ✓ ${cert.slug}/index.html + ${cert.domains.length} domain pages + og`);
  generated++;
}
console.log(`  ✓ ${domainGenerated} domain pages generated`);
{
  // One file per live test (data/page-titles/<slug>.json), so a visitor only fetches the test they open.
  const dir = path.join(ROOT, 'data', 'page-titles');
  fs.mkdirSync(dir, { recursive: true });
  fs.rmSync(path.join(ROOT, 'data', 'page-titles.json'), { force: true });
  const bySlug = {};
  for (const k of Object.keys(pageTitles).sort()) (bySlug[k.split('/')[1]] ||= {})[k] = pageTitles[k];
  const keep = new Set();
  for (const [slug, map] of Object.entries(bySlug)) {
    fs.writeFileSync(path.join(dir, `${slug}.json`), JSON.stringify(map));
    keep.add(`${slug}.json`);
  }
  for (const f of fs.readdirSync(dir)) if (!keep.has(f)) fs.unlinkSync(path.join(dir, f));
  console.log(`  ✓ data/page-titles/ (${keep.size} tests, ${Object.keys(pageTitles).length} titles)`);
}
fs.mkdirSync(path.join(ROOT, 'progress'), { recursive: true });
writeClean(path.join(ROOT, 'progress', 'index.html'), buildProgressShellHtml());
shellGenerated++;
fs.mkdirSync(path.join(ROOT, 'party'), { recursive: true });
writeClean(path.join(ROOT, 'party', 'index.html'), buildPartyShellHtml());
shellGenerated++;
console.log(`  ✓ ${shellGenerated} noindex SPA route shells (domain quiz, mixed quiz, progress, party)`);

const comingSoon = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'coming-soon.json'), 'utf8'));
let csGenerated = 0;
for (let i = 0; i < comingSoon.length; i++) {
  const cert = comingSoon[i];
  const dir = path.join(ROOT, cert.slug);
  fs.mkdirSync(dir, { recursive: true });
  writeClean(path.join(dir, 'index.html'), buildComingSoonHtml(cert, i + 1, certifications));
  await writeOgImage(path.join(ROOT, 'icons', 'og', `${cert.slug}.svg`), buildComingSoonOgSvg(cert));
  console.log(`  ⏳ ${cert.slug}/ (coming soon #${i + 1})`);
  csGenerated++;
}

const perCertCountsLive = perCertCounts;
{
  let perCertCounts = {};
  try { perCertCounts = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'counts.json'), 'utf8')).perCert || {}; } catch {}
  const cats = buildCategoryPages(certifications, perCertCounts);
  const guidesBuilt = loadGuides();
  buildGuidePages(guidesBuilt, certifications);
  console.log(`  ✓ practice-tests/ (${cats.length} category pages) + guides/ (${guidesBuilt.length} guides)`);
  await buildToeflPages({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, writeOgImage });
  console.log('  ✓ toefl/ + toefl/practice-test/');
  ROADMAP_URLS = buildRoadmapPages({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, certifications, comingSoon, perCert: perCertCountsLive });
  console.log(`  ✓ roadmap/ (hub + ${ROADMAP_URLS.length - 1} path pages)`);
  const daily = buildDailyPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, certifications, perDomain: perDomainCounts });
  console.log(`  ✓ daily/ + js/data/dailyPool.js (${daily.pool} tests in the Daily Mix pool)`);
  buildTeachersPages({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, buildSpaShellHtml, writeClean });
  buildSubnettingPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml });
  console.log('  ✓ subnetting/ (subnetting, binary and ports drills)');
  const typing = buildTypingPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml });
  console.log(`  ✓ typing/ (${typing.books} books and the key lessons)`);
  const mm = buildMentalMathPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ mental-math/ (${mm.count} problems from Ray's New Intellectual Arithmetic)`);
  const at = buildArmyTestPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ iq-test/ (${at.count} questions in the 1917 Army test bank)`);
  const pn = buildPianoPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ skills/piano/ (piano note reading, ${pn.steps} steps in Beyer's order)`);
  const pt = buildPeriodicTablePage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ skills/periodic-table/ (${pt.count} elements)`);
  const mc = buildMorsePage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ skills/morse/ (Morse code and ciphers, ${mc.count} characters)`);
  const mp = buildMapsPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ skills/maps/ (map game: ${mp.states} states, ${mp.countries} countries)`);
  const dt = buildDetectivePage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ skills/detective/ (${dt.count} detective cases, each checked to have one answer)`);
  const mn = buildMannersPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml });
  console.log(`  ✓ skills/manners/ (${mn.count} situations, ${mn.quoted} with a 1922 quote)`);
  const fw = buildFamousWordsPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ skills/famous-words/ (${fw.lines} lines from ${fw.docs} documents, each checked against its official transcript)`);
  const sh = buildShorthandPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ skills/shorthand/ (${sh.forms} shorthand forms, checked against the 1916 plates)`);
  const sky = await buildSkyPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ skills/constellations/ (${sky.figs} star patterns, ${sky.stars} stars from the Bright Star Catalogue)`);
  const drw = buildDrawingPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml });
  console.log(`  ✓ skills/drawing/ (${drw.count} Spencerian strokes and letters checked)`);
  const chess = buildChessPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ skills/chess/ (${chess.count} lessons from Capablanca's Chess Fundamentals, engine perft checked)`);
  const fq = buildFlagsPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml });
  console.log(`  ✓ skills/flags/ (${fq.count} flags, ${fq.meanings} official meanings)`);
  const an = buildAnatomyPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log(`  ✓ skills/anatomy/ (${an.plates} Gray's Anatomy drawings, ${an.parts} parts)`);
  await buildKnotsPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications });
  console.log('  ✓ skills/knots/ (10 knot lessons and the knot quiz)');
  const os = buildOtherSidePage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, certifications, totals: { tests: certifications.length, questions: grandTotal } });
  console.log(`  ✓ skills/ (The Other Side hub: ${os.live} live, ${os.soon} coming soon)`);
  console.log('  ✓ teachers/ + class/ (noindex class quiz shell)');
  buildCollegePage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, certifications, comingSoon });
  console.log('  ✓ college/ (College section, coming soon)');
  buildSiteMapPage({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, certifications, comingSoon, perCert: perCertCounts, categoryOf: c => LIVE_CATEGORY_MAP[c.slug] || c.category || 'Other' });
  console.log('  ✓ site-map/ (every test and upcoming test)');
  const scramble = await buildScramble(ROOT, certifications);
  console.log(`  ✓ js/data/scrambleTests.js (Word Scramble on ${scramble.tests} tests; too few terms: ${scramble.short.join(', ') || 'none'})`);
  BOOKING_URLS = buildBookingPages({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, certifications, lastCommitDate, firstPublishDate, bylineHtml, displayDate, datedSwitch: slug => DATED_SWITCH.get(slug) || '' });
  console.log(`  ✓ ${BOOKING_URLS.length} how-to-book pages`);
  const acro = await buildAcronymPages({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, clipText, certifications, lastCommitDate, firstPublishDate, bylineHtml, scrambleShort: scramble.short });
  ACRONYM_URLS = acro.urls;
  console.log(`  ✓ ${ACRONYM_URLS.length} acronym pages (under ${ACRO_PAGE.MIN} acronyms, no page: ${acro.skipped.length})`);
  VERSUS_URLS = buildVersusPages({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, certifications, comingSoon, lastCommitDate, firstPublishDate, bylineHtml, displayDate });
  console.log(`  ✓ vs/ (hub + ${VERSUS_URLS.length - 1} versus pages)`);
  const embed = await buildEmbedPages({ ROOT, SITE, htmlEscape, noDash, writeClean, certifications, loadDomainQuestions, consentBlock: buildConsentGtagBlock({ ads: false }), signs: SIGNS });
  console.log(`  ✓ embed/ (${embed.pages} noindex embed widget pages, ${embed.total} pool questions) + data/embed/ + js/data/embedStrings.js`);
  // Router bypass list for hand-built and generated static pages (imported by js/app.js).
  fs.writeFileSync(path.join(ROOT, 'js', 'data', 'staticPages.js'),
    `// GENERATED by scripts/build-seo.mjs. First URL segments that are real static pages, not SPA routes.\nexport const STATIC_PAGES = ${JSON.stringify(['about', 'privacy', 'cpa', 'practice-tests', 'guides', 'toefl', 'roadmap', 'daily', 'embed', 'teachers', 'subnetting', 'typing', 'skills', 'mental-math', 'iq-test', 'college', 'site-map', VS_DIR])};\n`);
}
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), buildSitemap(comingSoon));
console.log(`  ✓ sitemap.xml`);

writeClean(path.join(ROOT, 'llms.txt'), buildLlmsTxt(comingSoon));
console.log(`  ✓ llms.txt`);

writeClean(path.join(ROOT, 'llms-full.txt'), buildLlmsFullTxt(comingSoon));
console.log(`  ✓ llms-full.txt`);

writeClean(path.join(ROOT, 'feed.xml'), buildRssFeed(comingSoon));
console.log(`  ✓ feed.xml (RSS)`);

const counts = {
  total: grandTotal,
  liveCerts: certifications.length,
  comingSoonCerts: comingSoon.length,
  generatedAt: TODAY,
  perCert: perCertCounts,
  perDomain: perDomainCounts,
};
fs.writeFileSync(path.join(ROOT, 'data', 'counts.json'), JSON.stringify(counts));
console.log(`  ✓ data/counts.json (${grandTotal.toLocaleString()} questions across ${certifications.length} certs)`);

// Surface the SW cache version + this build's date so the footer can show "what's live"
// without hand-edits. Version comes from sw.js (the cache string is the deploy marker).
const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const version = (swSrc.match(/CACHE\s*=\s*['"]([^'"]+)['"]/) || [, 'unknown'])[1];
fs.writeFileSync(path.join(ROOT, 'data', 'build.json'), JSON.stringify({ version, builtAt: TODAY }));
console.log(`  ✓ data/build.json (${version}, ${TODAY})`);

// D2: persist first-publish dates so datePublished stops being overwritten with TODAY.
// Only rewritten when a key was actually added or seeded this run.
if (publishedDirty) {
  fs.writeFileSync(PUBLISHED_PATH, JSON.stringify(published, Object.keys(published).sort(), 2) + '\n');
  console.log(`  ✓ data/published.json (${Object.keys(published).length} pages)`);
}

// J1: persist SVG content hashes so unchanged OG images are not re-rendered to PNG on every build.
if (ogPngCacheDirty) {
  fs.writeFileSync(OG_PNG_CACHE_PATH, JSON.stringify(ogPngCache, Object.keys(ogPngCache).sort(), 2) + '\n');
  console.log(`  ✓ data/og-png-cache.json (${Object.keys(ogPngCache).length} images)`);
}

updateHomeIndex(certifications);
await writeOfflinePage(ROOT); // before the CSS stamp below, so offline.html gets it too
console.log(`  ✓ index.html (cert count + ItemList + FAQ + offerCount synced to ${certifications.length} live certs)`);

// CSS cache-bust: the CDN sends style.min.css with max-age=14400, so without a changing URL a
// returning visitor can run new page JS against a 4-hour-old stylesheet (seen 2026-12-09: the new
// featured carousel and go-to-bottom button rendered unstyled on a phone). Stamp every HTML page,
// generated and hand-built, with a content hash so the URL changes only when the CSS does.
{
  const cssV = crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, 'css', 'style.min.css'))).digest('hex').slice(0, 8);
  const SKIP = new Set(['node_modules', '.git', 'docs', 'scripts', 'data', 'icons', 'js', 'css']);
  let stamped = 0;
  const walk = dir => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) { if (!SKIP.has(e.name) && !e.name.startsWith('.')) walk(path.join(dir, e.name)); continue; }
      if (!e.name.endsWith('.html')) continue;
      const f = path.join(dir, e.name), s = fs.readFileSync(f, 'utf8');
      const t = s.replace(/\/css\/style\.min\.css(\?v=[0-9a-f]+)?"/g, `/css/style.min.css?v=${cssV}"`);
      if (t !== s) { fs.writeFileSync(f, t); stamped++; }
    }
  };
  walk(ROOT);
  console.log(`  ✓ style.min.css?v=${cssV} stamped into ${stamped} HTML files`);
}

// Offline manifests last: their byte counts and hashes must match the stamped HTML (build-offline.mjs).
buildOffline(ROOT, certifications, TODAY);

console.log(`\nGenerated ${generated} live cert pages + ${csGenerated} coming-soon stubs.`);

// Dated changes (scripts/lib/resolveDated.mjs): which ones this build applied and which are still to come.
{
  const dated = [
    ...RAW_CERTS.flatMap(c => listDated(c).map(d => ({ ...d, where: `${c.slug} ${d.path}` }))),
    ...listDated(loadVersusRaw(ROOT)).map(d => ({ ...d, where: `versus.json ${d.path}` })),
  ].sort((a, b) => a.on.localeCompare(b.on));
  const upcoming = dated.filter(d => d.on > BUILD_DATE);
  console.log(`\nDated changes (build date ${BUILD_DATE}): ${dated.length - upcoming.length} applied, ${upcoming.length} upcoming.`);
  for (const d of upcoming) console.log(`  ${d.on}  ${d.where}`);
  if (upcoming.length) console.log('  Pages change only on a build: rebuild on or after each date (.github/workflows/scheduled-rebuild.yml).');
}
