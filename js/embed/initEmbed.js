// Entry point of the embed widget page (/embed/<slug>/, built by scripts/build-embed.mjs). Standalone:
// it never loads the SPA. Reads ?n= (5 or 10) and ?lang= (en, es, fr, de, sw, any js/i18n language), fetches the test's small
// question pool (/data/embed/<slug>.json) and plays a short quiz. See "Embed widget" in CLAUDE.md.
import { EMBED_STRINGS } from '../data/embedStrings.js';
import { embedParams } from './embedParams.js';
import { makeEmbedT } from './makeEmbedT.js';
import { shuffle } from './shuffle.js';
import { startEmbedSet } from './startEmbedSet.js';
import { embedSite } from './embedSite.js';
import { trackEvent } from '../analytics/trackEvent.js';
import { botSignals } from '../analytics/botSignals.js';

async function init() {
  const root = document.documentElement;
  const slug = root.dataset.embed;
  const { n, lang } = embedParams(location.search, root.dataset.lang, Object.keys(EMBED_STRINGS));
  root.lang = lang;
  const T = makeEmbedT(EMBED_STRINGS, lang);
  const main = document.getElementById('eb-main');
  document.getElementById('eb-more').textContent = T('more');
  try {
    const res = await fetch(`/data/embed/${slug}.json`);
    if (!res.ok) throw new Error(String(res.status));
    const pool = await res.json();
    const state = { slug, name: pool.name, n, T, pool: shuffle(pool.q), pos: 0, site: embedSite() };
    trackEvent('embed_view', { cert: slug, lang, n, site: state.site, ...botSignals() });
    startEmbedSet(state);
  } catch (_) {
    main.innerHTML = `<p>${T('loadFailed')}</p><p><a href="/${slug}/" target="_blank" rel="noopener">${T('more')}</a></p>`;
  }
}

init();
