// Single-page app entry point: owns the path router, page shells, and lazy-loads each page's init module
import { renderNav } from './components/nav/renderNav.js';
import { renderFooter } from './components/footer/renderFooter.js';
import { renderBackToTop } from './components/backToTop/renderBackToTop.js';
import { renderConsent } from './components/consent/renderConsent.js';
import { renderQuickSearch } from './components/quickSearch/renderQuickSearch.js';
// Static import: its beforeinstallprompt listener (offline/installPrompt.js) is on from page load.
import { renderInstallApp } from './components/installApp/renderInstallApp.js';
import { renderPromoTab } from './components/promoTab/renderPromoTab.js';
import { renderRoadmapTab } from './components/roadmapTab/renderRoadmapTab.js';
import { renderTypingTab } from './components/typingTab/renderTypingTab.js';
import { sideTabsFade } from './utils/sideTabsFade.js';
import { initCopyCredit } from './components/copyCredit/initCopyCredit.js';
import { checkInactivityReset } from './storage/checkInactivityReset.js';
import { loadComingSoon } from './data/comingSoon/loadComingSoon.js';
import { STATIC_PAGES as STATIC_PAGE_SEGMENTS } from './data/staticPages.js';
import { sendPageView } from './analytics/sendPageView.js';
import { certifications } from './data/certifications/index.js';
import { t } from './i18n/t.js';
import { homeFirstNow } from './components/homeFirst/homeFirstNow.js';
import { homeBannerHtml } from './components/homeBanner/homeBannerHtml.js';
import { jumbotronHtml } from './components/jumbotron/jumbotronHtml.js';
import { otherSidePromoHtml } from './components/otherSidePromo/otherSidePromoHtml.js';
import { loadLang } from './i18n/loadLang.js';
import { setLang } from './i18n/setLang.js';
import { routeMode } from './router/routeMode.js';
import { syncLandingGuide } from './router/syncLandingGuide.js';
import { loadPageTitles } from './components/meta/loadPageTitles.js';
import { keepStaticHead } from './components/meta/keepStaticHead.js';

checkInactivityReset();
initCopyCredit();

// Built at render time so the strings follow the current language (see js/i18n).
const SHELLS = () => ({
  // Home: the first screen (search and Popular tests) and the numbers row in #hero, then the Coming
  // soon strip and the banner (owner notes "new first screen", 2026-12-28).
  home: `
    <main class="container container-home">
      <div id="hero">${homeFirstNow()}</div>
      <div id="cs-marquee"></div>${homeBannerHtml()}${otherSidePromoHtml()}${jumbotronHtml()}
      <div id="featured"></div>
      <h2 class="section-title" id="all-certs">${t('shell.allCertifications')}</h2>
      <div id="total-badge"></div>
      <div id="cert-list"></div>
    </main>`,

  // Cert page layout (owner blueprint 2026-12-21, see "Cert page layout" in CLAUDE.md). Section
  // numbers are a CSS counter on .cp-num; each block draws its own heading.
  cert: `
    <main class="container container-wide cp">
      <div id="cert-header"></div>
      <div id="progress-summary"></div>
      <div id="cert-about"></div>
      <section class="cp-sec" id="cert-domains"><div id="domains-head"></div><div id="domain-list"></div></section>
      <div id="cert-samples"></div>
      <div id="salary-panel"></div>
      <section class="cp-sec cp-match"><div id="acronym-drill"></div><div id="acronym-list"></div></section>
      <section class="cp-sec cp-match"><div id="service-drill"></div><div id="service-list"></div></section>
      <div class="cp-faq-row"><div id="cert-faq"></div><div id="affiliates"></div></div>
      <div id="cert-related"></div>
      <div id="cert-embed"></div>
    </main>`,

  domain: `
    <main class="container">
      <div id="domain-header"></div>
      <div id="domain-progress"></div>
      <div id="domain-actions"></div>
      <div id="mode-entry"></div>
      <div id="session-history"></div>
      <div id="weak-spots"></div>
      <div id="domain-share"></div>
    </main>`,

  quiz: `
    <main class="container">
      <div id="quiz-meta" class="quiz-meta" role="status" aria-live="polite"></div>
      <div id="question" aria-live="polite" aria-atomic="true"></div>
      <div id="question-timer" class="question-timer" aria-hidden="true"></div>
      <div id="answers" role="group" aria-label="${t('shell.answerChoices')}"></div>
      <div id="explanation" aria-live="polite"></div>
    </main>`,

  party: `
    <main class="container"></main>`,

  class: `
    <main class="container"></main>`,

  progress: `
    <main class="container container-wide">
      <div id="progress-overview"></div>
      <div id="progress-radars"></div>
      <div id="progress-certs"></div>
      <div id="progress-footer"></div>
    </main>`,
});

const NAV_ACTIVE = { home: 'home', progress: 'progress' };

function getPage() {
  const raw = location.pathname.replace('/index.html', '') || '/';
  const path = raw === '/' ? '/' : raw.replace(/\/$/, '');
  const segments = path === '/' ? [] : path.split('/').filter(Boolean);

  // Backward-compat redirects for old query-param URLs
  if (segments[0] === 'cert') {
    const certSlug = new URLSearchParams(location.search).get('cert');
    if (certSlug) { history.replaceState({}, '', `/${certSlug}/`); return getPage(); }
  }
  if (segments[0] === 'domain') {
    const p = new URLSearchParams(location.search);
    const c = p.get('cert'), d = p.get('domain');
    if (c && d) { history.replaceState({}, '', `/${c}/${d}/`); return getPage(); }
  }
  if (segments[0] === 'quiz') {
    const p = new URLSearchParams(location.search);
    const c = p.get('cert'), d = p.get('domain');
    if (c && d) {
      history.replaceState({}, '', d === '__mix__' ? `/${c}/mix/` : `/${c}/${d}/quiz/`);
      return getPage();
    }
  }

  if (segments.length === 0) return 'home';
  if (segments[0] === 'progress') return 'progress';
  if (segments[0] === 'party' && segments.length === 1) return 'party';
  if (segments[0] === 'class' && segments.length === 1) return 'class';
  if (segments.length === 1) return 'cert';
  if (segments.length === 2 && segments[1] === 'mix') return 'quiz';
  if (segments.length === 2) return 'domain';
  if (segments.length === 3 && segments[2] === 'quiz') return 'quiz';
  return '404';
}

// Saved courses tab (left edge, under Roadmaps): a literal import() so the offline core crawl
// (scripts/build-offline.mjs) keeps it on the device; it draws nothing until a course is saved.
function loadSavedTab() {
  import('./components/savedTab/renderSavedTab.js').then(m => m.renderSavedTab()).catch(() => {});
}

// Static pages (hand-built and generated) that bypass the SPA router; list is generated by build-seo.
const STATIC_PAGES = new Set(STATIC_PAGE_SEGMENTS);
// Second URL segments that are static pages under a cert (/<cert>/how-to-book/, /<cert>/acronyms/).
const STATIC_SUBPAGES = new Set(['how-to-book', 'acronyms']);

// Footer, back-to-top and consent banner have been drawn once (deferred to idle on first load).
let chromeRendered = false;

// UI language for this route: the cert's own lang on cert, domain and quiz routes, English
// everywhere else. fr.js and friends are fetched only when a non-English cert opens. When the
// language changes after the first render, footer, back-to-top and consent are redrawn.
// Returns a promise only when a dictionary has to be loaded, so English routes stay synchronous.
function applyRouteLang(page) {
  const slug = location.pathname.split('/').filter(Boolean)[0];
  // A class quiz (/class/?t=<slug>,...) plays in its first test's language.
  const certSlug = page === 'class' ? (new URLSearchParams(location.search).get('t') || '').split(',')[0] : slug;
  const cert = ['cert', 'domain', 'quiz', 'class'].includes(page) ? certifications.find(c => c.slug === certSlug) : null;
  // The Make it social join page takes the host test's language from its link (?lang=, see partyJoinUrl.js).
  const partyLang = page === 'party' ? new URLSearchParams(location.search).get('lang') : null;
  const lang = cert?.lang || (/^[a-z]{2,3}$/.test(partyLang || '') ? partyLang : 'en');
  const apply = () => {
    if (setLang(lang, cert?.country) && chromeRendered) { renderFooter(); renderBackToTop(); renderConsent(); renderQuickSearch(); renderInstallApp(); renderPromoTab(); renderTypingTab(); renderRoadmapTab(); loadSavedTab(); }
  };
  if (lang === 'en') { apply(); return null; }
  return loadLang(lang).then(apply);
}

async function route() {
  // If the SPA was pushed onto a static page URL (stale app.js, in-app link, back button),
  // load the real page instead of rendering a cert shell that says "not found".
  const firstSeg = location.pathname.split('/').filter(Boolean)[0];
  // /<cert>/how-to-book/ and /<cert>/acronyms/ are static pages too (scripts/build-booking.mjs,
  // scripts/build-acronym-pages.mjs).
  const isBookPage = STATIC_SUBPAGES.has(location.pathname.split('/').filter(Boolean)[1]);
  if (firstSeg && (STATIC_PAGES.has(firstSeg) || isBookPage) && document.documentElement.dataset.comingSoon !== '1') {
    location.replace(location.pathname + location.search);
    return;
  }
  let page = getPage();
  // ?mode=<id> on a test URL (see router/routeMode.js): a cert or domain page hands over to
  // the quiz that plays the mode, a quiz URL keeps a valid mode and drops any other.
  if (['cert', 'domain', 'quiz'].includes(page) && document.documentElement.dataset.comingSoon !== '1') {
    const target = routeMode(page);
    // The handoff lands on a quiz URL: run routeMode again so <body data-mode> is set for the engine.
    if (target) { history.replaceState(history.state, '', target); page = getPage(); routeMode(page); }
  }
  const langLoad = applyRouteLang(page);
  if (langLoad) await langLoad;
  document.body.dataset.page = page;
  const isComingSoon = document.documentElement.dataset.comingSoon === '1';

  // Coming-soon pages render their landing in #seo-static and leave #app empty;
  // render the nav and skip the page-specific init.
  if (isComingSoon) {
    renderNav(NAV_ACTIVE[page]);
    sendPageView();
    return;
  }

  // On the home page, index.html ships with the SHELL + hero already in #app so
  // LCP fires on static markup. Only inject SHELL when it's missing (SPA-navigated
  // to home from another route, or non-home pages).
  const app = document.getElementById('app');
  const hasStaticHero = page === 'home' && app.querySelector('.hero-inner');
  if (!hasStaticHero) {
    app.innerHTML = SHELLS()[page] ||
      `<main class="container">
        <div class="not-found">
          <div class="not-found-code">404</div>
          <h1 class="not-found-title">${t('shell.notFoundTitle')}</h1>
          <p class="not-found-body">${t('shell.notFoundBody')}</p>
          <a href="/" class="not-found-btn">${t('shell.notFoundHome')}</a>
          <a href="mailto:hello@quizbuffet.com?subject=QuizBuffet%20-%20Broken%20link: ${encodeURIComponent(location.pathname + location.search)}" class="not-found-report">${t('shell.notFoundReport')}</a>
        </div>
      </main>`;
  }

  window.scrollTo(0, 0);
  syncLandingGuide();
  renderNav(NAV_ACTIVE[page]);

  // After an in-app navigation setMeta() uses the build's own <title> for this URL
  // (data/page-titles/<slug>.json); a first load keeps the static head and fetches nothing.
  // Capped at 1.5 s so a slow network never holds the page back (setMeta then keeps its own title).
  if (['cert', 'domain', 'quiz'].includes(page) && !keepStaticHead()) {
    const slug = location.pathname.split('/').filter(Boolean)[0];
    await Promise.race([loadPageTitles(slug), new Promise(r => setTimeout(r, 1500))]);
  }

  // page_view goes out after the page's init has set its own title (see sendPageView.js).
  try {
  switch (page) {
    case 'home': {
      const { init } = await import('./pages/home/initHome.js');
      await init();
      break;
    }
    case 'cert': {
      const { init } = await import('./pages/certification/initCertification.js');
      await init();
      break;
    }
    case 'domain': {
      const { init } = await import('./pages/domain/initDomain.js');
      await init();
      break;
    }
    case 'quiz': {
      const { init } = await import('./pages/quiz/initQuiz.js');
      await init();
      break;
    }
    case 'party': {
      const { init } = await import('./pages/party/join/initPartyJoin.js');
      await init();
      break;
    }
    case 'class': {
      const { init } = await import('./pages/class/initClass.js');
      await init();
      break;
    }
    case 'progress': {
      const { init } = await import('./pages/progress/initProgress.js');
      await init();
      break;
    }
  }
  } finally {
    sendPageView();
  }
}

window.__qbBootCanonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
// Any in-app navigation hands the <head> to the SPA (see components/meta/keepStaticHead.js).
// A full-screen game (components/gameScreen/openGameScreen.js) sees Back first: it may confirm
// and exit to the page it was started from instead of re-rendering the same game URL.
window.addEventListener('popstate', () => { if (window.__qbGamePop?.()) return; window.__qbNavigated = true; route(); });
route();

// Footer + back-to-top are below the fold, defer to idle so they don't compete
// with the initial render and break up the main-thread task budget.
const idle = window.requestIdleCallback || (cb => setTimeout(cb, 200));
idle(() => { chromeRendered = true; renderFooter(); renderBackToTop(); renderConsent(); renderQuickSearch(); renderInstallApp(); renderPromoTab(); renderTypingTab(); renderRoadmapTab(); loadSavedTab(); sideTabsFade(); });

// Set of coming-soon slugs: loaded once. Clicks to these URLs do a NATIVE
// navigation, not a pushState, so the static rich coming-soon HTML loads
// directly (it has its own SPA-bypass logic via <html data-coming-soon="1">).
const COMING_SOON_SLUGS = new Set();
loadComingSoon().then(list => { list.forEach(c => COMING_SOON_SLUGS.add(c.slug)); });

// Intercept internal link clicks so navigation stays in-app (no full page reloads)
document.addEventListener('click', e => {
  // Coming-soon pages have no SPA state to preserve; let the browser do a real navigation.
  if (document.documentElement.dataset.comingSoon === '1') return;
  const a = e.target.closest('a');
  if (!a) return;

  const raw = a.getAttribute('href') || '';
  if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('javascript:')) return;
  if (a.target === '_blank' || a.hasAttribute('download')) return;

  let url;
  try { url = new URL(a.href); } catch (_) { return; }
  if (url.origin !== location.origin) return;

  // Let the browser handle non-HTML resources (RSS, sitemap, robots, llms, etc.) with a real navigation
  if (/\.(xml|txt|json|pdf|svg|png|jpe?g|gif|webp|ico|zip|md|csv)$/i.test(url.pathname)) return;

  // Coming-soon cert URLs are served as static rich HTML, let the browser
  // navigate natively so the new rich page is shown, not the SPA placeholder.
  const firstSeg = url.pathname.split('/').filter(Boolean)[0];
  if (firstSeg && (COMING_SOON_SLUGS.has(firstSeg) || STATIC_PAGES.has(firstSeg))) return;
  if (STATIC_SUBPAGES.has(url.pathname.split('/').filter(Boolean)[1])) return;

  const dest = url.pathname + url.search;
  if (dest === location.pathname + location.search) return;

  e.preventDefault();
  // from: the page this link was clicked on, so a game's Exit can step back to it (openGameScreen.js).
  // The hash rides along so a page can scroll to it once drawn (/progress/#saved-courses).
  history.pushState({ from: location.pathname + location.search }, '', dest + url.hash);
  window.dispatchEvent(new Event('popstate'));
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', e => {
    if (e.data?.type !== 'SW_UPDATED') return;
    const toast = document.createElement('div');
    toast.className = 'sw-toast';
    toast.innerHTML = `${t('shell.updated')} <button class="sw-toast-btn" id="sw-reload">${t('shell.refresh')}</button>`;
    document.body.appendChild(toast);
    document.getElementById('sw-reload').addEventListener('click', () => location.reload());
  });
}
