// Inner markup of the Saved tab: the drawer, then the label button. The drawer has two sections,
// each only when it has something: Saved courses (one link per course saved on this device, with
// its size, then "Manage saved courses") and My starred (savedTabStarsHtml).
import { t } from '../../i18n/t.js';
import { savedTabStarsHtml } from './savedTabStarsHtml.js';
import { formatMb } from '../../offline/formatMb.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function savedTabHtml(list, stars, open) {
  const items = list.map(c => `
        <li><a class="svt-link" href="/${esc(c.slug)}/" data-cert="${esc(c.slug)}">
          <span class="svt-name">${esc(c.name)}</span>
          <span class="svt-size">${t('savedTab.size', { mb: formatMb(c.bytes) })}</span>
        </a></li>`).join('');
  return `
  <div class="svt-slide">
    <div class="svt-panel" id="svt-panel" role="region" aria-label="${t('savedTab.aria')}"${open ? '' : ' inert'}>
      <div class="svt-head">
        <p class="svt-title">${t(list.length ? 'savedTab.title' : 'star.allTitle')}</p>
        <button type="button" class="svt-close" aria-label="${t('savedTab.close')}" title="${t('savedTab.close')}">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.4 5L5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6z"/></svg>
        </button>
      </div>
      ${list.length ? `<p class="svt-note">${t('savedTab.note')}</p>
      <ul class="svt-list">${items}
      </ul>
      <a class="svt-all" href="/progress/#saved-courses" data-cert="manage">${t('savedTab.manage')}</a>` : ''}
      ${savedTabStarsHtml(stars, list.length > 0)}
    </div>
    <button type="button" class="svt-label" aria-expanded="${open}" aria-controls="svt-panel">
      <svg class="svt-chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.4 5.4L14 4l-8 8 8 8 1.4-1.4L8.8 12z"/></svg>
      <span>${t('savedTab.tab')}</span>
    </button>
  </div>`;
}
