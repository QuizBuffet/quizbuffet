// Inner markup of the Roadmaps tab: the drawer with one link per path, then the label button.
import { t } from '../../i18n/t.js';
import { ROADMAP_PATHS } from '../../data/roadmapPaths.js';

const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

export function roadmapTabHtml(open) {
  const items = ROADMAP_PATHS.map((p, i) => `
        <li class="rmt-item" style="--i:${i}"><a class="rmt-link" href="/roadmap/${p.slug}/" data-path="${p.slug}">
          <span class="rmt-name">${cap(t(`roadmap.path.${p.slug}.name`))}</span>
          <span class="rmt-count">${t('roadmap.pathCount', { count: p.count })}</span>
        </a></li>`).join('');
  return `
  <div class="rmt-slide">
    <div class="rmt-panel" id="rmt-panel" role="region" aria-label="${t('roadmap.tabAria')}"${open ? '' : ' inert'}>
      <div class="rmt-head">
        <p class="rmt-title">${t('roadmap.tabTitle')}</p>
        <button type="button" class="rmt-close" aria-label="${t('roadmap.close')}" title="${t('roadmap.close')}">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.4 5L5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6z"/></svg>
        </button>
      </div>
      <p class="rmt-note">${t('roadmap.tabNote')}</p>
      <ul class="rmt-list">${items}
      </ul>
      <a class="rmt-all" href="/roadmap/" data-path="all">${t('roadmap.tabAll')}</a>
      <a class="rmt-all rmt-careers" href="/roadmap/careers/" data-path="careers">${t('roadmap.tabCareers')}</a>
    </div>
    <button type="button" class="rmt-label" aria-expanded="${open}" aria-controls="rmt-panel">
      <svg class="rmt-chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.4 5.4L14 4l-8 8 8 8 1.4-1.4L8.8 12z"/></svg>
      <span>${t('roadmap.tab')}</span>
    </button>
  </div>`;
}
