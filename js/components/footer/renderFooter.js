// Site footer, kept short on purpose (owner 2026-12-19: the full test list, stats and display
// settings repeated the home page and the nav gear). Brand line, site links (the Site map page lists every test), a short privacy note and the legal line.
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
  const build = await loadBuild();
  const buildStamp = build.version
    ? t('footer.buildStamp', { version: build.version, date: formatBuildDate(build.builtAt) })
    : '';

  el.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-brand"><img src="/favicon-32x32.png" width="30" height="30" alt="" class="footer-brand-img">QuizBuffet</div>
        <p class="footer-tagline">${t('footer.tagline')}</p>
        <div class="footer-links">
          <a href="/site-map/">${t('footer.linkSiteMap')}</a>
          <a href="/roadmap/">${t('footer.linkRoadmaps')}</a>
          <a href="/guides/">${t('footer.linkGuides')}</a>
          <a href="/daily/">${t('footer.linkDaily')}</a>
          <a href="/teachers/">${t('footer.linkTeachers')}</a>
          <a href="/skills/typing/">${t('footer.linkTyping')}</a>
          <a href="/about/">${t('footer.linkAbout')}</a>
          <a href="/privacy/">${t('footer.linkPrivacy')}</a>
          <a href="/feed.xml">${t('footer.rss')}</a>
          <a href="mailto:hello@quizbuffet.com?subject=QuizBuffet" class="footer-link-primary">${t('footer.linkContact')}</a>
          <a href="mailto:hello@quizbuffet.com" translate="no">hello@quizbuffet.com</a>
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
