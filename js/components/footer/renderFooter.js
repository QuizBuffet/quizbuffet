// Site footer: every live cert by full name grouped by category (internal links for SEO),
// a short accurate privacy note, display preferences, and one legal line.
import { certifications } from '../../data/certifications/index.js';
import { getTheme, applyTheme } from '../../utils/applyTheme.js';
import { getColorTheme, applyColorTheme } from '../../utils/applyColorTheme.js';
import { getSoundEnabled, toggleSound } from '../../utils/soundPref.js';
import { getCursor, setCursor, CURSORS } from '../../utils/cursorPref.js';
import { loadComingSoon } from '../../data/comingSoon/loadComingSoon.js';
import { loadCounts } from '../../data/counts/loadCounts.js';
import { LIVE_CATEGORY, CATEGORY_ORDER } from '../../data/certifications/liveCategory.js';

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
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

const SWATCHES = [
  { id: 'buffet',   label: 'Buffet'         },
  { id: 'navy',     label: 'Midnight Navy'  },
  { id: 'terminal', label: 'Terminal Green' },
  { id: 'amber',    label: 'Indigo Amber'   },
  { id: 'classic',  label: 'Classic'        },
  { id: 'pink',     label: 'Plush Pink'     },
  { id: 'neon',     label: 'Neon'           },
];

export async function renderFooter() {
  const el = document.getElementById('footer');
  if (!el) return;

  const year = new Date().getFullYear();
  const [comingSoon, build, counts] = await Promise.all([loadComingSoon(), loadBuild(), loadCounts()]);
  // Only certs that are live (have questions); fall back to all registered if counts fails.
  const perCert = counts?.perCert;
  const live = perCert ? certifications.filter(c => perCert[c.slug] > 0) : certifications;
  const questions = counts?.total ? counts.total.toLocaleString() : 'Thousands of';
  const buildStamp = build.version
    ? `${build.version} · updated ${formatBuildDate(build.builtAt)}`
    : '';

  const groups = new Map();
  for (const c of live) {
    const cat = LIVE_CATEGORY[c.slug] || c.category || 'Other';
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(c);
  }
  const rank = cat => { const i = CATEGORY_ORDER.indexOf(cat); return i < 0 ? 999 : i; };
  const cats = [...groups.keys()].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  const catHtml = cats.map(cat => {
    const links = groups.get(cat)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(c => `<li><a href="/${c.slug}/">${c.name}</a></li>`).join('');
    const hub = cat.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-');
    return `<div class="footer-cat">
      <a class="footer-cat-title" href="/practice-tests/${hub}/">${cat}<span class="footer-cat-count">${groups.get(cat).length}</span></a>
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
            <p class="footer-tagline">Built for anyone grinding toward a cert. Free practice tests, no account, no paywall.</p>
          </div>
          <div class="footer-stats">
            <div class="footer-stat"><span class="footer-stat-num">${questions}</span><span class="footer-stat-lbl">questions</span></div>
            <div class="footer-stat"><span class="footer-stat-num">${live.length}</span><span class="footer-stat-lbl">certifications</span></div>
            <div class="footer-stat"><span class="footer-stat-num">$0</span><span class="footer-stat-lbl">forever</span></div>
          </div>
        </div>

        <nav class="footer-cats" aria-label="All certifications">${catHtml}</nav>

        <div class="footer-soon">
          <span class="footer-soon-dot" aria-hidden="true"></span>
          <span>${comingSoon.length} more certifications in development. <a href="/">See what's coming &rarr;</a></span>
          <a class="footer-rss-btn" href="/feed.xml" title="Subscribe via RSS to get new cert launches in your reader">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.18 15.64a2.18 2.18 0 1 1 0 4.36 2.18 2.18 0 0 1 0-4.36zM4 4.44A19.56 19.56 0 0 1 23.56 24h-2.83A16.73 16.73 0 0 0 4 7.27V4.44zm0 5.66a13.9 13.9 0 0 1 13.9 13.9h-2.83A11.07 11.07 0 0 0 4 12.93V10.1z"/></svg>
            <span>RSS feed</span>
          </a>
          <span class="footer-soon-hint">Get notified when new certs go live.</span>
        </div>

        <div class="footer-links">
          <a href="/practice-tests/">Categories</a>
          <a href="/guides/">Study guides</a>
          <a href="/about/">About</a>
          <a href="/privacy/">Privacy &amp; cookies</a>
          <a href="mailto:artivicolab@gmail.com?subject=QuizBuffet" class="footer-link-primary">Contact us &rarr;</a>
        </div>

        <p class="footer-note">
          <strong>Your privacy:</strong> no accounts and no sign-ups. Your progress is saved only in your browser.
          We use Google Analytics to count visits and see which questions people find hard;
          it is never tied to your name or email, and we load no ad trackers.
          <a href="/privacy/">How analytics and consent work</a>.
        </p>

        <div class="footer-prefs">
          <div class="footer-prefs-row">
            <span class="footer-prefs-label">Theme</span>
            <button class="settings-toggle" id="footer-theme-toggle">${getTheme() === 'dark' ? 'Light' : 'Dark'}</button>
          </div>
          <div class="footer-prefs-row">
            <span class="footer-prefs-label">Sound</span>
            <button class="settings-toggle" id="footer-sound-toggle">${getSoundEnabled() ? '🔊 On' : '🔇 Off'}</button>
          </div>
          <div class="footer-prefs-row">
            <span class="footer-prefs-label">Color</span>
            <div class="color-swatches">${SWATCHES.map(({ id, label }) =>
              `<button class="color-swatch swatch-${id}${getColorTheme() === id ? ' active' : ''}" data-c="${id}" title="${label}" aria-label="${label} theme"></button>`
            ).join('')}</div>
          </div>
          <div class="footer-prefs-row footer-prefs-cursor">
            <span class="footer-prefs-label">Cursor</span>
            <div class="cursor-picker">${CURSORS.map(({ id, icon, label }) =>
              `<button class="cursor-opt${getCursor() === id ? ' active' : ''}" data-cur="${id}" aria-label="${label} cursor" title="${label}">${icon}</button>`
            ).join('')}</div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; ${year} QuizBuffet, an <a href="https://artivicolab.com/" rel="noopener">Artivico Lab</a> project. Not affiliated with any certification body; all trademarks belong to their owners.</span>
          ${buildStamp ? `<span class="footer-build" title="Service worker cache version and last build date">${buildStamp}</span>` : ''}
        </div>

      </div>
    </footer>`;

  document.getElementById('footer-theme-toggle').addEventListener('click', () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    document.getElementById('footer-theme-toggle').textContent = next === 'dark' ? 'Light' : 'Dark';
    const navToggle = document.getElementById('theme-toggle');
    if (navToggle) navToggle.textContent = next === 'dark' ? 'Light' : 'Dark';
  });

  document.getElementById('footer-sound-toggle').addEventListener('click', () => {
    const on = toggleSound();
    const btn = document.getElementById('footer-sound-toggle');
    btn.textContent = on ? '🔊 On' : '🔇 Off';
    btn.setAttribute('aria-label', on ? 'Mute' : 'Unmute');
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
