// Entry point for the cert route: resolves cert from hash param and renders all sections
import { renderAd } from '../../components/ad/renderAd.js';
import { certifications } from '../../data/certifications/index.js';
import { renderCertHeader } from './renderCertHeader.js';
import { renderCertDomainList } from './renderCertDomainList.js';
import { renderCertProgressSummary } from './renderCertProgressSummary.js';
import { renderCertAbout } from './renderCertAbout.js';
import { renderCertWays } from './renderCertWays.js';
import { sampleFromCq } from './sampleFromCq.js';
import { renderCertFAQ } from './renderCertFAQ.js';
import { renderRelatedCerts } from './renderRelatedCerts.js';
import { renderAcronymDrill, renderServiceDrill } from './renderAcronymDrill.js';
import { renderCertSamples } from './renderCertSamples.js';
import { renderTermsList } from './renderTermsList.js';
import { renderStarredEntry } from '../../components/starred/renderStarredEntry.js';
import { domainCount } from '../../loader/domainCount.js';
import { getRouteParams } from '../../router/initRouter.js';
import { setMeta } from '../../components/meta/setMeta.js';
import { setJsonLd } from '../../components/meta/setJsonLd.js';
import { affiliateLinksHTML } from '../../components/affiliates/affiliateLinksHTML.js';
import { renderSalaryPanel } from '../../components/salary/renderSalaryPanel.js';
import { loadPricing, getPricingEntry, formatPrice } from '../../data/pricing/loadPricing.js';
import { loadComingSoon } from '../../data/comingSoon/loadComingSoon.js';
import { t } from '../../i18n/t.js';

export async function init() {
  renderAd('ad-top');
  const certSlug = getRouteParams().cert;
  const cert = certifications.find(c => c.slug === certSlug);

  if (!cert) {
    // Maybe it's a coming-soon cert: render a placeholder card
    const list = await loadComingSoon();
    const comingSoon = list.find(c => c.slug === certSlug) || null;

    if (comingSoon) {
      setMeta(
        t('cert.soonMetaTitle', { name: comingSoon.name, code: comingSoon.code }),
        t('cert.soonMetaDesc', { name: comingSoon.name, code: comingSoon.code, tagline: comingSoon.tagline || '' })
      );
      document.getElementById('cert-header').innerHTML = `
        <h1 style="text-align:center;margin:1.5rem 0 0.25rem;">${comingSoon.name}</h1>
        <p style="text-align:center;color:var(--text-muted);margin:0 0 1.25rem;">${comingSoon.code} · ${comingSoon.vendor}</p>
        <div style="background:var(--surface,#f9f9f9);border:1px solid var(--border,#ddd);padding:1.25rem;border-radius:8px;max-width:40rem;margin:0 auto;">
          <div style="font-weight:700;font-size:1.15rem;margin-bottom:0.5rem;">📚 ${t('common.comingSoon')}</div>
          <p style="margin:0 0 0.75rem;">${comingSoon.tagline || ''}</p>
          ${comingSoon.about ? `<p style="font-size:0.95rem;color:var(--text-muted);margin:0 0 0.75rem;">${comingSoon.about}</p>` : ''}
          <p class="cert-header-price" data-price="${comingSoon.slug}" style="margin:0.75rem 0 0;"></p>
          <p style="margin:1rem 0 0;"><a href="/" class="btn">${t('common.backToAllCerts')}</a></p>
        </div>`;
      loadPricing().then(pricing => {
        const slot = document.querySelector('[data-price]');
        if (!slot) return;
        const entry = getPricingEntry(pricing, slot.dataset.price);
        if (!entry) { slot.remove(); return; }
        slot.innerHTML = `<span class="cert-header-price-other">${t('cert.priceOther', { price: formatPrice(entry.practice_usd) })}</span> · <strong class="cert-header-price-us">${t('cert.priceFreeWhenReady')}</strong>`;
      });
    } else {
      document.getElementById('cert-header').innerHTML = `<p>${t('cert.notFound')} <a href="/">${t('cert.notFoundHome')}</a></p>`;
    }
    // J11: #app now has real content; safe to hide the static #seo-static fallback (see the
    // comment on this page's <head> script in build-seo.mjs for why this isn't done eagerly).
    document.documentElement.classList.add('js');
    setJsonLd(null);
  } else {
    // Heavy fields (about, details, affiliates, ...) live in a per-cert lazy file, not the
    // eager `certifications` bundle (J3: keeps every other page from paying for all 50
    // certs' descriptions). Kick the fetch off now so it resolves in parallel with the
    // domain-count fetch below, same lazy-by-slug pattern as acronyms/services just below.
    const fullPromise = import(`../../data/certifications/full/${cert.slug}.js`)
      .then(m => m.certFull).catch(() => ({}));

    // Domain counts from the chunk index (js/loader/domainCount.js), not the whole question
    // banks: the quiz downloads only the questions it shows. Started now, used below.
    const countsPromise = Promise.all(cert.domains.map(d => domainCount(cert, d.slug)));

    // The hero's right panel (progress card, exam-day facts, Daily card) is drawn in the first
    // paint so nothing below it jumps when it arrives: wait for the small full file (modulepreloaded
    // by the page head) for the exam facts and for pricing (the price line under Start); the counts
    // are drawn as placeholders until they load. The static page stays on screen meanwhile.
    const [firstFull] = await Promise.all([fullPromise, loadPricing()]);
    const first = { ...cert, ...firstFull };
    renderCertHeader(first, null, []);
    // Before the 'js' class hides #seo-static: its sample questions move into #cert-samples
    // (synchronously on a direct landing), and the Flashcards card in Ways to study shows the first of them.
    const samplesReady = renderCertSamples(cert);
    let sample = sampleFromCq(document.querySelector('#cert-samples .seo-cq'));
    renderCertWays(cert, null, sample);
    renderCertAbout(cert);
    // J11: #app now has real content; safe to hide the static #seo-static fallback (see the
    // comment on this page's <head> script in build-seo.mjs for why this isn't done eagerly).
    document.documentElement.classList.add('js');
    renderSalaryPanel('salary-panel', cert.slug, cert.code);
    renderCertProgressSummary(cert);
    renderStarredEntry(cert);
    renderCertDomainList(cert);
    import(`../../data/acronyms/${cert.slug}.js`)
      .then(m => { renderAcronymDrill(m.acronyms); renderTermsList('acronym-list', m.acronyms, 'cert.acronymListShow', true); })
      .catch(() => {});
    import(`../../data/services/${cert.slug}.js`)
      .then(m => { renderServiceDrill(m.services); renderTermsList('service-list', m.services, 'cert.termListShow', false); })
      .catch(() => {});
    renderCertFAQ(cert, null);
    const affiliatesEl = document.getElementById('affiliates');
    if (affiliatesEl) affiliatesEl.innerHTML = affiliateLinksHTML(first);
    renderRelatedCerts(cert);

    const [full, counts, qs] = await Promise.all([
      fullPromise,
      countsPromise,
      samplesReady,
    ]);
    const certFull = { ...cert, ...full };
    const totalQ = counts.reduce((s, n) => s + n, 0);
    sample = sample || sampleFromCq(qs[0]);

    renderCertHeader(certFull, totalQ, counts);
    renderCertWays(certFull, totalQ, sample);
    renderCertAbout(certFull);
    renderCertFAQ(certFull, totalQ);
    import('../../components/embed/renderEmbedControl.js')
      .then(m => m.renderEmbedControl(cert, totalQ))
      .catch(() => {});
    const vars = { name: cert.name, code: cert.code, total: totalQ, domains: cert.domains.length };
    setMeta(t('cert.metaTitle', vars), t('cert.metaDesc', vars));
    setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Course',
          'name': t('cert.metaTitle', vars),
          'courseCode': cert.code,
          'description': certFull.about || t('cert.ldDescFallback', vars),
          'url': `https://quizbuffet.com/${cert.slug}/`,
          'provider': { '@type': 'EducationalOrganization', 'name': 'QuizBuffet', 'url': 'https://quizbuffet.com' },
          'educationalLevel': 'Professional',
          'teaches': cert.domains.map(d => d.name),
          'hasCourseInstance': {
            '@type': 'CourseInstance',
            'courseMode': 'online',
            'courseWorkload': t('cert.ldWorkload', vars),
          },
          'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
          'keywords': t('cert.ldKeywords', vars),
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': 'https://quizbuffet.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': cert.name, 'item': `https://quizbuffet.com/${cert.slug}/` },
          ],
        },
        {
          '@type': 'FAQPage',
          'mainEntity': [
            {
              '@type': 'Question',
              'name': t('cert.ldFaqWhatQ', vars),
              'acceptedAnswer': { '@type': 'Answer', 'text': certFull.about },
            },
            {
              '@type': 'Question',
              'name': t('cert.ldFaqCountQ', vars),
              'acceptedAnswer': { '@type': 'Answer', 'text': certFull.details },
            },
            {
              '@type': 'Question',
              'name': t('cert.ldFaqFreeQ', vars),
              'acceptedAnswer': { '@type': 'Answer', 'text': t('cert.ldFaqFreeA', vars) },
            },
          ],
        },
      ],
    });
  }

  renderAd('ad-bottom');
}
