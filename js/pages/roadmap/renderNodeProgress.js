// Adds a small completion ring to each live test the visitor has started.
import { certProgress } from './certProgress.js';
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';

const R = 9, C = 2 * Math.PI * R;

export function renderNodeProgress(chart) {
  chart.querySelectorAll('.rm-node[data-domains]').forEach(node => {
    const share = certProgress(node.dataset.slug, node.dataset.domains.split(' '), Number(node.dataset.total));
    if (!share) return;
    const pct = fmtPct(Math.max(1, Math.round(share * 100)));
    const ring = document.createElement('span');
    ring.className = 'rm-prog';
    ring.setAttribute('role', 'img');
    ring.setAttribute('aria-label', t('roadmap.progress', { pct }));
    ring.innerHTML = `<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle class="rm-prog-track" cx="11" cy="11" r="${R}"/><circle class="rm-prog-bar" cx="11" cy="11" r="${R}" stroke-dasharray="${(C * share).toFixed(2)} ${C.toFixed(2)}"/></svg><span class="rm-prog-pct" aria-hidden="true">${pct}</span>`;
    node.querySelector('.rm-card').appendChild(ring);
  });
}
