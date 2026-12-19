// Renders domain name, cert name, weight and back link at the top of the domain page
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { flagHTML } from '../../components/flag/flagHTML.js';

export function renderDomainHeader(cert, domain, backLink) {
  const el = document.getElementById('domain-header');
  if (!el) return;
  // Same fallback as the cert page's domain cards: position in the exam when no number is set.
  const number = domain.number ?? String(cert.domains.findIndex(d => d.slug === domain.slug) + 1);
  el.innerHTML = `
    <div style="margin:16px 0 12px">
      <a href="${backLink}" style="font-size:15px;color:var(--text-muted)">← ${cert.name}</a>
      <h1 style="font-size:clamp(18px,5vw,24px);font-weight:700;margin:6px 0 3px;line-height:1.3">${flagHTML(cert.country)}${domain.name}</h1>
      <p style="font-size:clamp(15px,3.8vw,17px);color:var(--text-muted)">${cert.bankWeights ? t('domain.headerMetaNoWeight', { number, code: `<span translate="no">${cert.code}</span>` }) : t('domain.headerMeta', { number, pct: fmtPct(domain.weight), code: `<span translate="no">${cert.code}</span>` })}</p>
    </div>`;
}
