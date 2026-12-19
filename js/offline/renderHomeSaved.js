// "Saved on this phone" on the home page: one compact row (heading, then a link to every course
// saved on this device and "See all"), drawn after the "Pick up where you left off" card or the jumbotron (else after #hero) only when at least one is saved (the home page is in the shared offline shell,
// so this list is how a visitor with no connection finds their courses). Static HTML untouched.
import { offlineSupported } from './offlineSupported.js';
import { listSavedCourses } from './listSavedCourses.js';
import { injectOfflineCss } from './injectOfflineCss.js';
import { t } from '../i18n/t.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function renderHomeSaved() {
  const hero = document.getElementById('hero');
  if (!offlineSupported() || !hero) return;
  const list = await listSavedCourses().catch(() => []);
  let el = document.getElementById('home-saved');
  if (!list.length) { if (el) el.remove(); return; }
  injectOfflineCss();
  if (!el) {
    el = document.createElement('section');
    el.id = 'home-saved';
    (document.getElementById('home-continue') || document.getElementById('home-jumbo') || hero).after(el);
  }
  el.title = t('offline.homeNote');
  el.innerHTML = `<h2>${t('offline.homeTitle')}</h2>
    <ul class="qb-off-links">${list.map(c => `<li><a href="/${esc(c.slug)}/">${esc(c.name)}</a></li>`).join('')}<li class="qb-off-all"><a href="/progress/#saved-courses">${t('offline.seeAll')}</a></li></ul>`;
}
