// Site footer, kept short on purpose (owner 2026-12-19: the full test list, stats and display
// settings repeated the home page and the nav gear). Brand line, one row of category hub links,
// site links, a short privacy note and the legal line.
import { certifications } from '../../data/certifications/index.js';
import { EXTRA_EXAMS } from '../../data/certifications/extraExams.js';
import { loadCounts } from '../../data/counts/loadCounts.js';
import { LIVE_CATEGORY, CATEGORY_ORDER } from '../../data/certifications/liveCategory.js';
import { t } from '../../i18n/t.js';
import { getLang } from '../../i18n/getLang.js';
import { fmtDate } from '../../i18n/fmtDate.js';

async function loadBuild() {
  try {
    const res = await fetch('/data/build.json');
    if (res.ok) return await res.json();
  } catch (_) {}
  return { version: '', builtAt: '' };
}

function formatBuildDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d)) return iso;
  return fmtDate(d, 'long');
}

// English keeps its original line breaks; the dictionary stores the note on one line.
const PRIVACY_NOTE_EN = `<strong>Your privacy:</strong> no accounts and no sign-ups. Your progress is saved only in your browser.
          We use Google Analytics to count visits and see which questions people find hard;
          it is never tied to your name or email, and we load no ad trackers.
          <a href="/privacy/">How analytics and consent work</a>.`;

export async function renderFooter() {
  const el = document.getElementById('footer');
  if (!el) return;

  const year = new Date().getFullYear();
  const [build, counts] = await Promise.all([loadBuild(), loadCounts()]);
  const perCert = counts?.perCert;
  const live = perCert ? certifications.filter(c => perCert[c.slug] > 0) : certifications;
  const buildStamp = build.version
    ? t('footer.buildStamp', { version: build.version, date: formatBuildDate(build.builtAt) })
    : '';

  const groups = new Map();
  for (const c of [...live, ...EXTRA_EXAMS]) {
    const cat = LIVE_CATEGORY[c.slug] || c.category || 'Other';
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(c);
  }
  const rank = cat => { const i = CATEGORY_ORDER.indexOf(cat); return i < 0 ? 999 : i; };
  const cats = [...groups.keys()].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  const catHtml = cats.map(cat => {
    const own = groups.get(cat).every(c => c.href) ? groups.get(cat)[0].href : '';
    const hub = own || `/practice-tests/${cat.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-')}/`;
    return `<a href="${hub}">${cat === 'Other' ? t('footer.catOther') : cat}</a>`;
  }).join('');

  el.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-brand"><img src="/favicon-32x32.png" width="30" height="30" alt="" class="footer-brand-img">QuizBuffet</div>
        <p class="footer-tagline">${t('footer.tagline')}</p>
        <nav class="footer-links footer-catlinks" aria-label="${t('footer.allCertsAria')}">${catHtml}</nav>
        <div class="footer-links">
          <a href="/roadmap/">${t('footer.linkRoadmaps')}</a>
          <a href="/guides/">${t('footer.linkGuides')}</a>
          <a href="/daily/">${t('footer.linkDaily')}</a>
          <a href="/teachers/">${t('footer.linkTeachers')}</a>
          <a href="/about/">${t('footer.linkAbout')}</a>
          <a href="/privacy/">${t('footer.linkPrivacy')}</a>
          <a href="/feed.xml">${t('footer.rss')}</a>
          <a href="mailto:artivicolab@gmail.com?subject=QuizBuffet" class="footer-link-primary">${t('footer.linkContact')}</a>
        </div>
        <p class="footer-note">
          ${getLang() === 'en' ? PRIVACY_NOTE_EN : t('footer.privacyNote')}
        </p>
        <div class="footer-bottom">
          <span>${t('footer.legal', { year })}</span>
          ${buildStamp ? `<span class="footer-build" title="${t('footer.buildTitle')}">${buildStamp}</span>` : ''}
        </div>
      </div>
    </footer>`;
}
