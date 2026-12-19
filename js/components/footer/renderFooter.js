// Site footer: every live cert by full name grouped by category (internal links for SEO),
// a short accurate privacy note, display preferences, and one legal line.
import { certifications } from '../../data/certifications/index.js';
import { EXTRA_EXAMS } from '../../data/certifications/extraExams.js';
import { getTheme, applyTheme } from '../../utils/applyTheme.js';
import { getColorTheme, applyColorTheme } from '../../utils/applyColorTheme.js';
import { getSoundEnabled, toggleSound } from '../../utils/soundPref.js';
import { getCursor, setCursor, CURSORS } from '../../utils/cursorPref.js';
import { loadComingSoon } from '../../data/comingSoon/loadComingSoon.js';
import { loadCounts } from '../../data/counts/loadCounts.js';
import { LIVE_CATEGORY, CATEGORY_ORDER } from '../../data/certifications/liveCategory.js';
import { t } from '../../i18n/t.js';
import { getLang } from '../../i18n/getLang.js';
import { fmtNum } from '../../i18n/fmtNum.js';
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
  // iso is YYYY-MM-DD; render as "May 14, 2026" in the user's locale-leaning shape.
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d)) return iso;
  return fmtDate(d, 'long');
}

const SWATCHES = ['buffet', 'navy', 'terminal', 'amber', 'classic', 'pink', 'neon'];

// English keeps its original line breaks; the dictionary stores the note on one line.
const PRIVACY_NOTE_EN = `<strong>Your privacy:</strong> no accounts and no sign-ups. Your progress is saved only in your browser.
          We use Google Analytics to count visits and see which questions people find hard;
          it is never tied to your name or email, and we load no ad trackers.
          <a href="/privacy/">How analytics and consent work</a>.`;

export async function renderFooter() {
  const el = document.getElementById('footer');
  if (!el) return;

  const year = new Date().getFullYear();
  const [comingSoon, build, counts] = await Promise.all([loadComingSoon(), loadBuild(), loadCounts()]);
  // Only certs that are live (have questions); fall back to all registered if counts fails.
  const perCert = counts?.perCert;
  const live = perCert ? certifications.filter(c => perCert[c.slug] > 0) : certifications;
  const questions = counts?.total ? fmtNum(counts.total) : t('footer.thousandsOf');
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
    const links = groups.get(cat)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(c => `<li><a href="${c.href || `/${c.slug}/`}">${c.name}</a></li>`).join('');
    // A category made only of exams with their own section has no hub page: link the exam itself.
    const own = groups.get(cat).every(c => c.href) ? groups.get(cat)[0].href : '';
    const hub = own || `/practice-tests/${cat.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-')}/`;
    return `<div class="footer-cat">
      <a class="footer-cat-title" href="${hub}">${cat === 'Other' ? t('footer.catOther') : cat}<span class="footer-cat-count">${groups.get(cat).length}</span></a>
      <ul>${links}</ul></div>`;
  }).join('');

  el.innerHTML = `
    <footer class="footer">
      <div class="footer-orbs" aria-hidden="true">
        <span class="footer-orb"></span><span class="footer-orb"></span><span class="footer-orb"></span><span class="footer-orb"></span>
      </div>
      <div class="container">

        <div class="footer-hero">
          <div class="footer-hero-text">
            <div class="footer-brand"><img src="/favicon-32x32.png" width="30" height="30" alt="" class="footer-brand-img">QuizBuffet</div>
            <p class="footer-tagline">${t('footer.tagline')}</p>
          </div>
          <div class="footer-stats">
            <div class="footer-stat"><span class="footer-stat-num">${questions}</span><span class="footer-stat-lbl">${t('footer.statQuestions')}</span></div>
            <div class="footer-stat"><span class="footer-stat-num">${live.length}</span><span class="footer-stat-lbl">${t('footer.statCerts')}</span></div>
            <div class="footer-stat"><span class="footer-stat-num">$0</span><span class="footer-stat-lbl">${t('footer.statForever')}</span></div>
          </div>
        </div>

        <nav class="footer-cats" aria-label="${t('footer.allCertsAria')}">${catHtml}</nav>

        <div class="footer-soon">
          <span class="footer-soon-dot" aria-hidden="true"></span>
          <span>${t('footer.soonCount', { count: comingSoon.length })} <a href="/">${t('footer.soonLink')}</a></span>
          <a class="footer-rss-btn" href="/feed.xml" title="${t('footer.rssTitle')}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.18 15.64a2.18 2.18 0 1 1 0 4.36 2.18 2.18 0 0 1 0-4.36zM4 4.44A19.56 19.56 0 0 1 23.56 24h-2.83A16.73 16.73 0 0 0 4 7.27V4.44zm0 5.66a13.9 13.9 0 0 1 13.9 13.9h-2.83A11.07 11.07 0 0 0 4 12.93V10.1z"/></svg>
            <span>${t('footer.rss')}</span>
          </a>
          <span class="footer-soon-hint">${t('footer.soonHint')}</span>
        </div>

        <div class="footer-links">
          <a href="/practice-tests/">${t('footer.linkCategories')}</a>
          <a href="/guides/">${t('footer.linkGuides')}</a>
          <a href="/roadmap/">${t('footer.linkRoadmaps')}</a>
          <a href="/daily/">${t('footer.linkDaily')}</a>
          <a href="/teachers/">${t('footer.linkTeachers')}</a>
          <a href="/about/">${t('footer.linkAbout')}</a>
          <a href="/privacy/">${t('footer.linkPrivacy')}</a>
          <a href="mailto:artivicolab@gmail.com?subject=QuizBuffet" class="footer-link-primary">${t('footer.linkContact')}</a>
        </div>

        <p class="footer-note">
          ${getLang() === 'en' ? PRIVACY_NOTE_EN : t('footer.privacyNote')}
        </p>

        <div class="footer-prefs">
          <div class="footer-prefs-row">
            <span class="footer-prefs-label">${t('nav.theme')}</span>
            <button class="settings-toggle" id="footer-theme-toggle">${getTheme() === 'dark' ? t('nav.themeLight') : t('nav.themeDark')}</button>
          </div>
          <div class="footer-prefs-row">
            <span class="footer-prefs-label">${t('nav.sound')}</span>
            <button class="settings-toggle" id="footer-sound-toggle">${getSoundEnabled() ? `🔊 ${t('nav.soundOn')}` : `🔇 ${t('nav.soundOff')}`}</button>
          </div>
          <div class="footer-prefs-row">
            <span class="footer-prefs-label">${t('nav.color')}</span>
            <div class="color-swatches">${SWATCHES.map(id => {
              const label = t(`swatch.${id}`);
              return `<button class="color-swatch swatch-${id}${getColorTheme() === id ? ' active' : ''}" data-c="${id}" title="${label}" aria-label="${t('nav.swatchAria', { label })}"></button>`;
            }).join('')}</div>
          </div>
          <div class="footer-prefs-row footer-prefs-cursor">
            <span class="footer-prefs-label">${t('nav.cursor')}</span>
            <div class="cursor-picker">${CURSORS.map(({ id, icon }) => {
              const label = t(`cursor.${id}`);
              return `<button class="cursor-opt${getCursor() === id ? ' active' : ''}" data-cur="${id}" aria-label="${t('nav.cursorAria', { label })}" title="${label}">${icon}</button>`;
            }).join('')}</div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>${t('footer.legal', { year })}</span>
          ${buildStamp ? `<span class="footer-build" title="${t('footer.buildTitle')}">${buildStamp}</span>` : ''}
        </div>

      </div>
    </footer>`;

  document.getElementById('footer-theme-toggle').addEventListener('click', () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    const label = next === 'dark' ? t('nav.themeLight') : t('nav.themeDark');
    document.getElementById('footer-theme-toggle').textContent = label;
    const navToggle = document.getElementById('theme-toggle');
    if (navToggle) navToggle.textContent = label;
  });

  document.getElementById('footer-sound-toggle').addEventListener('click', () => {
    const on = toggleSound();
    const btn = document.getElementById('footer-sound-toggle');
    btn.textContent = on ? `🔊 ${t('nav.soundOn')}` : `🔇 ${t('nav.soundOff')}`;
    btn.setAttribute('aria-label', on ? t('nav.mute') : t('nav.unmute'));
  });

  el.querySelectorAll('.color-swatch').forEach(btn => {
    btn.addEventListener('click', () => {
      applyColorTheme(btn.dataset.c);
      el.querySelectorAll('.color-swatch').forEach(b =>
        b.classList.toggle('active', b.dataset.c === btn.dataset.c)
      );
      document.querySelectorAll('#nav .color-swatch').forEach(b =>
        b.classList.toggle('active', b.dataset.c === btn.dataset.c)
      );
    });
  });

  el.querySelectorAll('.cursor-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      setCursor(btn.dataset.cur);
      el.querySelectorAll('.cursor-opt').forEach(b =>
        b.classList.toggle('active', b.dataset.cur === btn.dataset.cur)
      );
    });
  });
}
