// "Your class links on this device": every link made here, newest first, with its quiz ID, size
// and date, Copy link and Open. Nothing is stored online, so this list is per device.
import { getClassLinks } from './getClassLinks.js';
import { copyText } from '../daily/copyText.js';
import { esc } from '../class/esc.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { t } from '../../i18n/t.js';

export function renderSavedLinks(el) {
  const list = getClassLinks();
  if (!list.length) { el.innerHTML = ''; return; }
  el.innerHTML = `<h3 class="tch-step">${t('teach.savedTitle')}</h3>
    <ul class="tch-saved">${list.map((l, i) => `<li>
      <span class="tch-saved-name">${esc(l.title || t('teach.untitled'))}</span>
      <span class="tch-meta">${esc(t('teach.savedMeta', { id: l.id, count: l.n, date: fmtDate(new Date(l.at), 'long') }))}</span>
      <span class="tch-row"><button type="button" class="tch-btn" data-copy="${i}">${t('teach.copyLink')}</button>
      <a class="tch-btn" href="${esc(l.url)}" target="_blank" rel="noopener">${t('teach.openStudent')}</a></span>
      <span class="tch-note" role="status" data-msg="${i}"></span></li>`).join('')}</ul>`;
  el.onclick = async e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const ok = await copyText(list[b.dataset.copy].url);
    el.querySelector(`[data-msg="${b.dataset.copy}"]`).textContent = ok ? t('teach.linkCopied') : t('teach.linkCopyFail');
  };
}
