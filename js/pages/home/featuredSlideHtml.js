// One featured-cert slide. All slides stay in the DOM stacked in one grid cell (see .fc-stage),
// so the card is always as tall as its tallest slide and rotating never moves the page.
import { t } from '../../i18n/t.js';

const TOP_DOMAINS = 4;

export function featuredSlideHtml(cert, on) {
  const domains = cert.domains || [];
  const top = [...domains].sort((a, b) => (b.weight || 0) - (a.weight || 0)).slice(0, TOP_DOMAINS);
  const rows = top.map(d => `
        <li class="fc-row">
          <span class="fc-row-name">${d.name}</span>
          <span class="fc-row-pct">${d.weight || 0}%</span>
          <span class="fc-row-track"><span class="fc-row-fill" style="width:${Math.max(4, d.weight || 0)}%"></span></span>
        </li>`).join('');
  const meta = [cert.vendor, cert.code].filter(Boolean).join(' · ');
  const more = domains.length - top.length;

  return `
    <article class="fc-slide${on ? ' is-on' : ''}">
      <div class="fc-main">
        <p class="fc-kicker">Featured certification</p>
        <h2 class="fc-name">${cert.name}</h2>
        ${meta ? `<p class="fc-meta">${meta}</p>` : ''}
        ${cert.tagline ? `<p class="fc-desc">${cert.tagline}</p>` : ''}
        <p class="fc-facts"><b data-count="${cert.slug}">&nbsp;</b> questions · <b>${domains.length}</b> ${domains.length === 1 ? 'domain' : 'domains'} · free</p>
        <a href="/${cert.slug}/" class="fc-cta">Start practicing <span aria-hidden="true">→</span></a>
      </div>
      <div class="fc-side">
        <p class="fc-side-title">${cert.bankWeights ? t('home.featuredBankTitle') : 'Heaviest exam domains'}</p>
        <ul class="fc-rows">${rows}</ul>
        ${more > 0 ? `<p class="fc-more">+${more} more on the cert page</p>` : ''}
      </div>
    </article>`;
}
