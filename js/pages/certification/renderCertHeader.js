// Cert page dashboard hero: vendor tag, name, code, stats row, progress ring, primary CTA.
// Reads progress from localStorage so the ring shows real % complete.
import { loadPricing, getPricingEntry, formatPrice } from '../../data/pricing/loadPricing.js';
import { renderModeEntry } from '../../components/supercharge/renderModeEntry.js';
import { renderOfflineSave } from '../../offline/renderOfflineSave.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { getDomainProgress } from '../../storage/getDomainProgress.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { flagHTML } from '../../components/flag/flagHTML.js';
import { examBadgeHtml } from '../../components/examBadge/examBadgeHtml.js';

// "Last updated" byline: emits ISO date for <time datetime> attribute and a
// human-readable display version. Both represent the same day so Google's byline
// pipeline can match the visible byline to JSON-LD `dateModified`.
function buildIsoToday() {
  return new Date().toISOString().slice(0, 10);
}
function buildDisplayToday() {
  return fmtDate(new Date(), 'long');
}

function computeOverallProgress(cert) {
  let domainsDone = 0;
  let totalCorrect = 0;
  let totalAttempted = 0;
  cert.domains.forEach(d => {
    const key = `${cert.slug}--${d.slug}`;
    const prog = getDomainProgress(key);
    if (prog.completed) domainsDone++;
    totalCorrect += prog.correct.length;
    totalAttempted += prog.correct.length + prog.failed.length;
  });
  return {
    domainsDone,
    totalCorrect,
    totalAttempted,
    domainsPct: Math.round((domainsDone / cert.domains.length) * 100),
  };
}

function progressRingSvg(pct) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct / 100);
  return `
    <svg class="cert-ring" width="124" height="124" viewBox="0 0 124 124" aria-hidden="true">
      <circle class="cert-ring-track" cx="62" cy="62" r="${r}" />
      <circle class="cert-ring-fill" cx="62" cy="62" r="${r}"
              stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"
              transform="rotate(-90 62 62)" />
      <text class="cert-ring-pct" x="62" y="62" text-anchor="middle" dominant-baseline="central">${fmtPct(pct)}</text>
    </svg>`;
}

export function renderCertHeader(cert, totalQ) {
  const el = document.getElementById('cert-header');
  if (!el) return;

  const { domainsDone, totalCorrect, domainsPct } = computeOverallProgress(cert);
  const hasProgress = domainsDone > 0 || totalCorrect > 0;
  const primaryCtaLabel = hasProgress ? t('cert.ctaContinue') : t('cert.ctaStart');
  const totalQuestionsLabel = totalQ ? fmtNum(totalQ) : '…';

  el.innerHTML = `
    <section class="cert-hero">
      <div class="cert-hero-main">
        <div class="cert-hero-vendor">${cert.vendor}</div>
        <h1 class="cert-hero-title">${flagHTML(cert.country)}${cert.name}</h1>
        <div class="cert-hero-meta">
          ${examBadgeHtml(cert)}
          ${cert.tagline ? `<span class="cert-hero-tagline">${cert.tagline}</span>` : ''}
        </div>
        <div class="cert-hero-stats">
          <div class="cert-stat">
            <div class="cert-stat-value">${totalQuestionsLabel}</div>
            <div class="cert-stat-label">${t('cert.statQuestions')}</div>
          </div>
          <div class="cert-stat">
            <div class="cert-stat-value">${cert.domains.length}</div>
            <div class="cert-stat-label">${t('cert.statDomains')}</div>
          </div>
          <div class="cert-stat">
            <div class="cert-stat-value">${domainsDone}/${cert.domains.length}</div>
            <div class="cert-stat-label">${t('cert.statComplete')}</div>
          </div>
        </div>
        <div class="cert-hero-cta-row">
          <a href="/${cert.slug}/mix/" class="cert-hero-cta cert-hero-cta-primary">${primaryCtaLabel} <span aria-hidden="true">→</span></a>
          <p class="cert-hero-price" data-price="${cert.slug}"></p>
        </div>
        <div id="mode-entry"></div>
      </div>
      <div class="cert-hero-ring">
        ${progressRingSvg(domainsPct)}
        <div class="cert-ring-caption">${hasProgress ? t('cert.ringProgress') : t('cert.ringStart')}</div>
      </div>
    </section>
    <section class="cert-about">
      <h2 class="cert-section-title">${t('cert.aboutTitle')}</h2>
      ${cert.about ? `<p class="cert-about-lead">${cert.about}</p>` : ''}
      ${cert.details ? `<p class="cert-about-details"><strong>${t('cert.examFormat')}</strong> ${cert.details}</p>` : ''}
      ${Array.isArray(cert.officialSources) && cert.officialSources.length ? `
      <p class="cert-about-details"><strong>${t('cert.officialSources')}</strong> ${cert.officialSources.map(s => `<a href="${s.url}" target="_blank" rel="noopener nofollow">${s.label}</a>`).join(' · ')}</p>` : ''}
      <p class="cert-byline"><time datetime="${buildIsoToday()}">${t('cert.lastUpdated', { date: buildDisplayToday() })}</time></p>
    </section>`;

  // The CTA above is this page's Start (plain practice, the mixed quiz); Supercharge sits under it.
  el.querySelector('.cert-hero-cta-primary').addEventListener('click', () =>
    trackEvent('mode_selected', { cert: cert.slug, domain: 'mix', mode: 'practice' }));
  renderModeEntry(cert.slug);
  renderOfflineSave(cert.slug);

  loadPricing().then(pricing => {
    const slot = el.querySelector('[data-price]');
    if (!slot) return;
    const entry = getPricingEntry(pricing, slot.dataset.price);
    if (!entry) { slot.remove(); return; }
    slot.innerHTML = `<span class="cert-header-price-other">${t('cert.priceOther', { price: formatPrice(entry.practice_usd) })}</span> · <strong class="cert-header-price-us">${t('cert.priceFreeHere')}</strong>`;
  });
}
