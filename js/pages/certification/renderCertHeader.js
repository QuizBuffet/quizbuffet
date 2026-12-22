// Cert page hero (blueprint 2026-12-21): category chip, H1, version badge, tagline, three stats,
// the green Start, the price line, the mode pills (#mode-entry) and Save this course; on the right
// (heroAsideHtml; counts [] and totalQ null draw it with placeholder numbers until the domain
// counts load) the progress card and the Daily Challenge card.
// Reads progress from localStorage so the ring shows real % complete.
import { loadPricing, pricingNow, getPricingEntry, formatPrice } from '../../data/pricing/loadPricing.js';
import { renderModeEntry } from '../../components/supercharge/renderModeEntry.js';
import { renderOfflineSave } from '../../offline/renderOfflineSave.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { getDomainProgress } from '../../storage/getDomainProgress.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { flagHTML } from '../../components/flag/flagHTML.js';
import { examBadgeHtml } from '../../components/examBadge/examBadgeHtml.js';
import { heroTitleHtml } from './heroTitleHtml.js';
import { heroAsideHtml } from './heroAsideHtml.js';
import { selectMode } from '../../utils/selectMode.js';
import { versionPickerHtml } from '../../components/testGroup/versionPickerHtml.js';
import { certifications } from '../../data/certifications/index.js';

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

export function renderCertHeader(cert, totalQ, counts = null) {
  const el = document.getElementById('cert-header');
  if (!el) return;

  const prog = computeOverallProgress(cert);
  const { domainsDone, totalCorrect } = prog;
  const hasProgress = domainsDone > 0 || totalCorrect > 0;
  const primaryCtaLabel = hasProgress ? t('cert.ctaContinue') : t('cert.ctaStart');
  const totalQuestionsLabel = totalQ ? fmtNum(totalQ) : '…';
  const stat = (v, label) => `<div class="cert-stat"><div class="cert-stat-value">${v}</div><div class="cert-stat-label">${label}</div></div>`;

  el.innerHTML = `
    <section class="cert-hero">
      <div class="cert-hero-main">
        <div class="cert-hero-vendor">${cert.vendor}</div>
        <h1 class="cert-hero-title">${flagHTML(cert.country)}${heroTitleHtml(cert.name)}</h1>
        <div class="cert-hero-meta">${examBadgeHtml(cert)}</div>
        ${versionPickerHtml(cert, certifications)}
        ${cert.tagline ? `<p class="cert-hero-tagline">${cert.tagline}</p>` : ''}
        <div class="cert-hero-stats">
          ${stat(totalQuestionsLabel, t('cert.statQuestions'))}
          ${stat(fmtNum(cert.domains.length), t('cert.statDomains'))}
          ${stat(`${fmtNum(domainsDone)}/${fmtNum(cert.domains.length)}`, t('cert.statComplete'))}
        </div>
        <div class="cert-hero-cta-row">
          <a href="/${cert.slug}/mix/" class="cert-hero-cta cert-hero-cta-primary">${primaryCtaLabel} <span class="cert-cta-arrow" aria-hidden="true">→</span></a>
          <p class="cert-hero-price" data-price="${cert.slug}"></p>
        </div>
        <div id="mode-entry"></div>
      </div>
      ${counts ? heroAsideHtml(cert, counts, totalQ, prog, progressRingSvg(totalQ ? Math.min(100, Math.round((prog.totalAttempted / totalQ) * 100)) : 0)) : ''}
    </section>`;

  // The CTA above is this page's Start (plain practice, the mixed quiz); Supercharge sits under it.
  el.querySelector('.cert-hero-cta-primary').addEventListener('click', () =>
    trackEvent('mode_selected', { cert: cert.slug, domain: 'mix', mode: 'practice' }));
  el.querySelector('.cp-aside')?.addEventListener('click', e => {
    const a = e.target.closest('a[data-mode]');
    if (a) selectMode(a.dataset.mode, cert.slug, null);
  });
  renderModeEntry(cert.slug);
  renderOfflineSave(cert.slug);

  // The price line is filled in the same paint when pricing is already loaded (initCertification
  // waits for it before the first render), so the pills under it never jump.
  const fillPrice = pricing => {
    const slot = el.querySelector('[data-price]');
    if (!slot) return;
    const entry = getPricingEntry(pricing, slot.dataset.price);
    if (!entry) { slot.remove(); return; }
    slot.innerHTML = `<span class="cert-header-price-other">${t('cert.priceOther', { price: formatPrice(entry.practice_usd) })}</span> · <strong class="cert-header-price-us">${t('cert.priceFreeHere')}</strong>`;
  };
  if (pricingNow()) fillPrice(pricingNow()); else loadPricing().then(fillPrice);
}
