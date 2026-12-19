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
import { sdFxCss } from './sdFxCss.js';
import { openGameScreen } from '../../../components/gameScreen/openGameScreen.js';
import { t } from '../../../i18n/t.js';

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

  // Every Sudden Death screen plays in the full-screen frame. Exit while a run is on asks first;
  // the run is not ended or recorded, it stays paused in this tab (same question, same clock).
  const ctx = { name, backLink };
  const gs = openGameScreen(document.querySelector('#app main'), {
    backLink,
    confirmText: () => (ctx.run?.status === 'play' ? t('game.sdConfirm') : ''),
    stepOf: () => document.getElementById('question')?.firstElementChild || null,
    shrink: '#question .question-text',
  });
  sdFxCss();
  gs.info.append(document.getElementById('quiz-meta'), document.getElementById('question-timer'));

  const pool = isMix ? await loadAllDomains(certMeta)
    : (await loadDomain(certMeta.slug, domainSlug, certMeta)).map(q => ({ ...q, _storageKey: scope }));
  if (!pool.length) {
    document.getElementById('question').innerHTML = `<p style="padding:12px 0">${t('quiz.noQuestions')} <a href="${backLink}">${t('common.back')}</a></p>`;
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
