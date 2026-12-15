// Inner markup of the side tab: the label button, then the drawer with one card per sister site.
import { t } from '../../i18n/t.js';
import { getLang } from '../../i18n/getLang.js';
import { promoSites, PROMO_UTM } from '../../data/promoSites.js';

const OUT = '<svg class="promo-out" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14zM5 5h6v2H7v10h10v-4h2v6H5z"/></svg>';

function card(site) {
  const href = `${site.langUrl?.[getLang()] || site.url}?${PROMO_UTM}`;
  return `
      <a class="promo-card" href="${href}" target="_blank" rel="noopener" data-site="${site.id}">
        <span class="promo-mark" aria-hidden="true">${site.mark}</span>
        <span class="promo-text">
          <span class="promo-name">${site.name}</span>
          <span class="promo-desc">${t(`promo.${site.id}.desc`)}</span>
          <span class="promo-meta">${t(`promo.${site.id}.meta`)}</span>
          <span class="promo-host">${site.host} ${OUT}<span class="promo-sr">${t('promo.newTab')}</span></span>
        </span>
      </a>`;
}

export function promoTabHtml(open) {
  return `
  <div class="promo-slide">
    <button type="button" class="promo-label" aria-expanded="${open}" aria-controls="promo-panel">
      <svg class="promo-chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.4 5.4L14 4l-8 8 8 8 1.4-1.4L8.8 12z"/></svg>
      <span class="promo-label-text">${t('promo.tab')}</span>
    </button>
    <div class="promo-panel" id="promo-panel" role="region" aria-label="${t('promo.aria')}"${open ? '' : ' inert'}>
      <div class="promo-head">
        <p class="promo-title">${t('promo.title')}</p>
        <button type="button" class="promo-close" aria-label="${t('promo.close')}" title="${t('promo.close')}">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.4 5L5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6z"/></svg>
        </button>
      </div>
      <p class="promo-note">${t('promo.note')}</p>${promoSites.map(card).join('')}
    </div>
  </div>`;
}
