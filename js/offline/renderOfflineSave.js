// "Save this course" row on a test's cert and domain pages, right under the mode buttons
// (#mode-entry). Not saved: one line on what it is for, a button and the size (storage, and
// the data it costs to download). Saving: progress. Saved: where it lives and how to open it
// offline, a link to the Saved courses list on /progress/, an install hint (installHintHtml),
// and "Remove from phone". Hidden when the browser cannot keep files, or when offline and the
// course is not saved.
import { offlineSupported } from './offlineSupported.js';
import { fetchOfflineMeta } from './fetchOfflineMeta.js';
import { readSavedMeta } from './readSavedMeta.js';
import { saveCourse } from './saveCourse.js';
import { removeCourse } from './removeCourse.js';
import { refreshSavedCourses } from './refreshSavedCourses.js';
import { watchOnline } from './watchOnline.js';
import { injectOfflineCss } from './injectOfflineCss.js';
import { formatMb } from './formatMb.js';
import { fmtSavedDate } from './fmtSavedDate.js';
import { offlineCacheName } from './offlineCacheName.js';
import { installHintHtml } from './installHintHtml.js';
import { installPrompt } from './installPrompt.js';
import { offlinePendingHtml } from './offlinePendingHtml.js';
import { trackEvent } from '../analytics/trackEvent.js';
import { t } from '../i18n/t.js';
import { fmtPct } from '../i18n/fmtPct.js';

function slot() {
  const anchor = document.getElementById('mode-entry');
  if (!anchor) return null;
  let el = document.getElementById('offline-save');
  if (!el) {
    el = document.createElement('div');
    el.id = 'offline-save';
    anchor.after(el);
  }
  return el;
}

export async function renderOfflineSave(certSlug) {
  if (!offlineSupported() || !certSlug) return;
  const el = slot();
  if (!el) return;
  injectOfflineCss();
  // First paint: the not-saved row (the usual case) with its real height; draw() replaces it.
  if (!el.firstChild) el.innerHTML = offlinePendingHtml();
  watchOnline();
  refreshSavedCourses().then(() => draw());

  async function draw() {
    if (el.dataset.busy) return;
    const saved = await readSavedMeta(certSlug);
    if (saved) {
      el.hidden = false;
      el.innerHTML = `<div class="qb-off"><span class="qb-off-note">${t('offline.saved', { date: fmtSavedDate(saved.date) })}
        <a href="/progress/#saved-courses">${t('offline.seeAll')}</a></span>
        ${installHintHtml()}
        <button type="button" class="qb-off-btn" data-off="remove">${t('offline.remove')}</button></div>`;
      return;
    }
    let live;
    // No manifest (offline and not saved, or a failed fetch): hide the row and free its room.
    try { live = await fetchOfflineMeta(certSlug); } catch (_) { el.innerHTML = ''; el.hidden = true; return; }
    el.hidden = false;
    const coreSaved = await caches.has(offlineCacheName('core'));
    const [cb, cg] = coreSaved ? [0, 0] : live.core || [0, 0];
    el.innerHTML = `<div class="qb-off"><span class="qb-off-lead">${t('offline.lead')}</span><button type="button" class="qb-off-btn" data-off="save">${t('offline.save')}</button>
      <span class="qb-off-note">${t('offline.size', { mb: formatMb(live.bytes + cb), dl: formatMb(live.gz + cg) })}</span></div>`;
    el._mb = Math.round((live.bytes + cb) / 104857.6) / 10;
  }

  if (!el._qbBound) {
    el._qbBound = true;
    el.addEventListener('click', async e => {
      const btn = e.target.closest('[data-off]');
      if (!btn || el.dataset.busy) return;
      if (btn.dataset.off === 'install') {
        const p = installPrompt(true);
        if (p) { p.prompt(); await p.userChoice.catch(() => null); }
        return draw();
      }
      const note = el.querySelector('.qb-off-note');
      el.dataset.busy = '1';
      btn.disabled = true;
      try {
        if (btn.dataset.off === 'save') {
          await saveCourse(certSlug, f => { note.textContent = t('offline.saving', { pct: fmtPct(Math.floor(f * 100)) }); });
          trackEvent('course_saved', { cert: certSlug, mb: el._mb || 0 });
        } else {
          await removeCourse(certSlug);
          trackEvent('course_removed', { cert: certSlug });
        }
        delete el.dataset.busy;
        await draw();
      } catch (_) {
        delete el.dataset.busy;
        await draw();
        const n = el.querySelector('.qb-off-note');
        if (n) n.textContent = t('offline.failed');
      }
    });
  }
  await draw();
}
