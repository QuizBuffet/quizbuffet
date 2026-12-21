// Sudden Death (?mode=sudden-death on a quiz URL, see "Sudden Death" in CLAUDE.md): questions
// keep coming from one domain or, on /<cert>/mix/, every domain of the cert. Plays from its own
// sessionStorage run and never writes practice progress (answers, completion, session order).
import { setMeta } from '../../../components/meta/setMeta.js';
import { setJsonLd } from '../../../components/meta/setJsonLd.js';
import { loadDomain } from '../../../loader/loadDomain.js';
import { loadAllDomains } from '../../../loader/loadAllDomains.js';
import { getRun } from './getRun.js';
import { newRun } from './newRun.js';
import { sdKey } from './sdKey.js';
import { showRun } from './showRun.js';
import { sdbCss } from './sdbCss.js';
import { sdbKeys } from './sdbKeys.js';
import { openGameScreen } from '../../../components/gameScreen/openGameScreen.js';
import { t } from '../../../i18n/t.js';

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function initSuddenDeath(certMeta, domainSlug) {
  const isMix = domainSlug === '__mix__';
  const domainMeta = isMix ? null : certMeta.domains.find(d => d.slug === domainSlug);
  const scope = `${certMeta.slug}--${domainSlug}`;
  const name = domainMeta ? t('sd.scopeName', { cert: certMeta.name, domain: domainMeta.name }) : certMeta.name;
  const backLink = domainMeta ? `/${certMeta.slug}/${domainSlug}/` : `/${certMeta.slug}/`;
  const home = 'https://quizbuffet.com';

  setMeta(t('sd.title', { name }), t('sd.metaDesc', { name }));
  setJsonLd({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('common.home'), item: `${home}/` },
      { '@type': 'ListItem', position: 2, name: certMeta.name, item: `${home}/${certMeta.slug}/` },
      ...(domainMeta ? [{ '@type': 'ListItem', position: 3, name: domainMeta.name, item: `${home}${backLink}` }] : []),
    ],
  });

  // Every Sudden Death screen plays in the full-screen frame, dressed as the scoreboard (fixed
  // colours, see sdbCss.js; no zoom: long text scrolls inside its own card). Exit while a run is
  // on asks first; the run is not ended or recorded, it stays paused in this tab (same question,
  // same clock).
  sdbCss();
  const main = document.querySelector('#app main');
  main.innerHTML = '<div id="sdb" class="sdb-root"></div>';
  const ctx = { name, backLink, cert: certMeta, domainName: domainMeta?.name || '' };
  const onKey = e => sdbKeys(e);
  const gs = openGameScreen(main, {
    backLink,
    confirmText: () => (ctx.run?.status === 'play' ? t('game.sdConfirm') : ''),
    onClose: () => { main.classList.remove('sdb-table'); document.removeEventListener('keydown', onKey); },
    stepOf: () => ctx.root?.firstElementChild || null,
    shrink: '',
  });
  main.classList.add('sdb-table');
  gs.box.classList.add('sdb-box');
  ctx.root = gs.box.querySelector('#sdb');
  const mode = t('mode.suddenDeath');
  const cut = mode.indexOf(' ');
  const title = cut > 0 ? `<i>${esc(mode.slice(0, cut))}</i>${esc(mode.slice(cut))}` : esc(mode);
  gs.info.innerHTML = `<span class="sdb-brand"><span class="sdb-logo">QuizBuffet</span><span class="sdb-slash" aria-hidden="true">/</span><span class="sdb-bname">${esc(t('sd.bar', { name }))}</span></span>
    <span class="sdb-ptitle"><span class="sdb-pname">${title}</span><span class="sdb-psub">${esc(name)}</span></span>
    <span class="sdb-stats"></span><span class="sdb-sr" role="status" aria-live="polite"></span>`;
  const exitLabel = gs.bar.querySelector('.gs-exit span');
  if (exitLabel) exitLabel.textContent = t('sd.quit');
  ctx.stats = gs.info.querySelector('.sdb-stats');
  const live = gs.info.querySelector('[role="status"]');
  ctx.say = text => { live.textContent = text; };
  document.addEventListener('keydown', onKey);

  const pool = isMix ? await loadAllDomains(certMeta)
    : (await loadDomain(certMeta.slug, domainSlug, certMeta)).map(q => ({ ...q, _storageKey: scope }));
  if (!pool.length) {
    ctx.root.innerHTML = `<p class="sdb-empty">${t('quiz.noQuestions')} <a href="${backLink}">${t('common.back')}</a></p>`;
    return;
  }

  let run = getRun(scope);
  if (!run || (run.status === 'over' && !history.state?.sdOver)) {
    let timer = false;
    try { timer = localStorage.getItem('qb_sd_timer') === '1'; } catch (_) {}
    run = newRun(scope, timer);
  }
  Object.assign(ctx, { run, pool, byKey: Object.fromEntries(pool.map(q => [sdKey(q), q])) });
  ctx.next = note => showRun(ctx, note);
  ctx.next();
}
