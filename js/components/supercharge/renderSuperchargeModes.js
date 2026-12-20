// Draws the mode list into the Supercharge panel and wires "Unlock all", which is
// remembered (qb_supercharge.unlockedAll) and redraws the list with everything open.
import { superchargeModesHtml } from './superchargeModesHtml.js';
import { getSuperchargeLevel } from '../../storage/getSuperchargeLevel.js';
import { setSupercharge } from '../../storage/setSupercharge.js';
import { bindStarredRow } from '../starred/bindStarredRow.js';

export function renderSuperchargeModes(el, certSlug, domainSlug, modes) {
  if (!el) return;
  el.innerHTML = superchargeModesHtml(certSlug, domainSlug, getSuperchargeLevel(), modes);
  bindStarredRow(el, certSlug, domainSlug);
  el.querySelector('.sc-unlock')?.addEventListener('click', () => {
    setSupercharge({ unlockedAll: true });
    renderSuperchargeModes(el, certSlug, domainSlug, modes);
    el.querySelector('.sc-mode')?.focus();
  });
}
