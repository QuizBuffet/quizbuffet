// "Saved courses" section on /progress/: every course kept on this device with its size,
// version date, and a "Remove from phone" button. Inserted before #progress-footer as
// #saved-courses, the anchor the cert page's "See all saved courses" and the home list link
// to; it scrolls into view once drawn when the URL carries that hash.
import { offlineSupported } from './offlineSupported.js';
import { listSavedCourses } from './listSavedCourses.js';
import { removeCourse } from './removeCourse.js';
import { injectOfflineCss } from './injectOfflineCss.js';
import { formatMb } from './formatMb.js';
import { fmtSavedDate } from './fmtSavedDate.js';
import { trackEvent } from '../analytics/trackEvent.js';
import { t } from '../i18n/t.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function renderSavedCourses() {
  const footer = document.getElementById('progress-footer');
  if (!offlineSupported() || !footer) return;
  injectOfflineCss();
  let el = document.getElementById('saved-courses');
  if (!el) {
    el = document.createElement('section');
    el.id = 'saved-courses';
    footer.before(el);
  }
  const list = await listSavedCourses();
  el.innerHTML = `<h2>${t('offline.listTitle')}</h2>${list.length ? `<ul class="qb-off-list">${list.map(c => `
    <li><a href="/${esc(c.slug)}/">${esc(c.name)}</a>
      <span class="qb-off-note">${t('offline.listRow', { mb: formatMb(c.bytes), date: fmtSavedDate(c.date) })}</span>
      <button type="button" class="qb-off-btn" data-off-remove="${esc(c.slug)}">${t('offline.remove')}</button></li>`).join('')}</ul>`
    : `<p class="qb-off-note">${t('offline.listNone')}</p>`}`;
  if (location.hash === '#saved-courses' && !el._qbScrolled) {
    el._qbScrolled = true;
    el.scrollIntoView();
  }
  el.onclick = async e => {
    const btn = e.target.closest('[data-off-remove]');
    if (!btn) return;
    btn.disabled = true;
    await removeCourse(btn.dataset.offRemove);
    trackEvent('course_removed', { cert: btn.dataset.offRemove });
    renderSavedCourses();
  };
}
