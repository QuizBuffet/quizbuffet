import { certifications } from '../../data/certifications/index.js';
import { getTotalQuestionCount } from '../../loader/getTotalQuestionCount.js';
import { getTheme, applyTheme } from '../../utils/applyTheme.js';
import { getColorTheme, applyColorTheme } from '../../utils/applyColorTheme.js';
import { getSoundEnabled, toggleSound } from '../../utils/soundPref.js';
import { getCursor, setCursor, CURSORS } from '../../utils/cursorPref.js';
import { t } from '../../i18n/t.js';
import { bindNavScroll } from './bindNavScroll.js';
import { syncThemeControls } from './syncThemeControls.js';
import { THEME_ICONS } from './themeIcons.js';
import { watchSystemTheme } from '../../utils/watchSystemTheme.js';
import { sideLink } from '../sideSwitch/sideLink.js';
import { initSideSwitch } from '../sideSwitch/initSideSwitch.js';

function getNavStats() {
  const totalDomains = certifications.reduce((sum, c) => sum + c.domains.length, 0);
  let domainsComplete = 0, domainsStarted = 0, totalCorrect = 0, totalWrong = 0;

  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith('qb_')) continue;
    const raw = localStorage.getItem(key);
    if (!raw) continue;
    try {
      const d = JSON.parse(raw);
      let correct, failed;
      if (d.answers && typeof d.answers === 'object') {
        correct = Object.values(d.answers).filter(v => v === true).length;
        failed  = Object.values(d.answers).filter(v => v === false).length;
      } else {
        correct = (d.correct || []).length;
        failed  = (d.failed  || []).length;
      }
      if (d.completed) { domainsComplete++; domainsStarted++; }
      else if (correct > 0) domainsStarted++;
      totalCorrect += correct;
      totalWrong   += failed;
    } catch {}
  }

  return { totalDomains, domainsComplete, domainsStarted, totalCorrect, totalWrong };
}

export function renderNav(active) {
  const el = document.getElementById('nav');
  if (!el) return;

  const links = [
    { id: 'home', href: '/', label: t('nav.home') },
    sideLink(),
    { id: 'progress', href: '/progress', label: t('nav.progress') },
    { id: 'about', href: '/about/', label: t('nav.about') },
    { id: 'college', href: '/college/', label: `${t('nav.college')} <span class="nav-soon">${t('nav.soon')}</span>`, aria: t('nav.collegeAria') },
  ];
  initSideSwitch();
  // Static pages pass no active id; the College page still marks its own link.
  const current = active || (location.pathname.startsWith('/college/') ? 'college' : '');

  // Stats need a localStorage scan + counts.json fetch, defer to keep nav painting fast.
  // Initial render uses neutral placeholders; an idle callback below fills the real values.
  const domainLabel = ' ';
  const correctPct = 0;
  const wrongPct   = 0;
  const rightLabel = '<span class="nav-stat-text">&nbsp;</span>';

  const isDark       = getTheme() === 'dark';
  const soundOn      = getSoundEnabled();
  const activeCursor = getCursor();
  const colorTheme   = getColorTheme();

  const SWATCHES = [
    { id: 'white',    label: t('swatch.white')    },
    { id: 'buffet',   label: t('swatch.buffet')   },
    { id: 'navy',     label: t('swatch.navy')     },
    { id: 'terminal', label: t('swatch.terminal') },
    { id: 'amber',    label: t('swatch.amber')    },
    { id: 'classic',  label: t('swatch.classic')  },
    { id: 'pink',     label: t('swatch.pink')     },
    { id: 'neon',     label: t('swatch.neon')     },
  ];

  const swatches = SWATCHES.map(({ id, label }) =>
    `<button class="color-swatch swatch-${id}${colorTheme === id ? ' active' : ''}" data-c="${id}" title="${label}" aria-label="${t('nav.swatchAria', { label })}"></button>`
  ).join('');

  const cursorOpts = CURSORS.map(({ id, icon }) => {
    const label = t(`cursor.${id}`);
    return `<button class="cursor-opt${activeCursor === id ? ' active' : ''}" data-cur="${id}" aria-label="${t('nav.cursorAria', { label })}" title="${label}">${icon}</button>`;
  }
  ).join('');

  el.innerHTML = `
    <nav class="nav">
      <a href="/" class="nav-logo"><img src="/favicon-32x32.png" width="28" height="28" alt="" class="nav-logo-img">QuizBuffet</a>
      <div class="nav-menu">
        ${links.map(l => `<a href="${l.href}" class="nav-${l.id}${current === l.id ? ' active' : ''}"${current === l.id ? ' aria-current="page"' : ''}${l.aria ? ` aria-label="${l.aria}"` : ''}${l.to ? ` data-side-to="${l.to}"` : ''}>${l.label}</a>`).join('')}
        <button type="button" class="nav-settings-btn nav-theme-btn" id="theme-btn" aria-pressed="${isDark}" aria-label="${t('nav.darkMode')}" title="${t('nav.darkMode')}">${THEME_ICONS}</button>
        <button class="nav-settings-btn" id="settings-btn" aria-label="${t('nav.settings')}" aria-expanded="false"><svg class="nav-gear" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>
      </div>
    </nav>
    <div class="settings-dropdown" id="settings-dropdown" hidden>
      <div class="settings-row">
        <span class="settings-label">${t('nav.theme')}</span>
        <button class="settings-toggle" id="theme-toggle">${isDark ? t('nav.themeLight') : t('nav.themeDark')}</button>
      </div>
      <div class="settings-row">
        <span class="settings-label">${t('nav.sound')}</span>
        <button class="settings-toggle" id="sound-toggle" aria-label="${soundOn ? t('nav.mute') : t('nav.unmute')}">${soundOn ? `🔊 ${t('nav.soundOn')}` : `🔇 ${t('nav.soundOff')}`}</button>
      </div>
      <div class="settings-row">
        <span class="settings-label">${t('nav.color')}</span>
        <div class="color-swatches">${swatches}</div>
      </div>
      <div class="settings-row settings-cursor-row">
        <span class="settings-label">${t('nav.cursor')}</span>
        <div class="cursor-picker">${cursorOpts}</div>
      </div>
    </div>
    <div class="nav-stats">
      <span class="nav-stat-text">${domainLabel}</span>
      <div class="nav-stat-track">
        <div class="nav-stat-correct-fill" style="width:${correctPct}%"></div>
        <div class="nav-stat-wrong-fill"   style="width:${wrongPct}%"></div>
      </div>
      ${rightLabel}
    </div>`;

  bindNavScroll(el.querySelector('.nav-menu'));

  // ── Settings dropdown toggle ──────────────────────────────────────────────
  const settingsBtn      = document.getElementById('settings-btn');
  const settingsDropdown = document.getElementById('settings-dropdown');

  settingsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !settingsDropdown.hidden;
    settingsDropdown.hidden = open;
    settingsBtn.setAttribute('aria-expanded', String(!open));
  });

  document.addEventListener('click', (e) => {
    if (!settingsDropdown.hidden && !settingsDropdown.contains(e.target) && e.target !== settingsBtn) {
      settingsDropdown.hidden = true;
      settingsBtn.setAttribute('aria-expanded', 'false');
    }
  }, { capture: true });

  window.addEventListener('popstate', () => {
    settingsDropdown.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
  });

  // ── Theme ─────────────────────────────────────────────────────────────────
  // The moon/sun button beside the gear and the Light/Dark row in the panel do the same thing.
  const flipTheme = () => {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
    syncThemeControls();
  };
  document.getElementById('theme-btn').addEventListener('click', flipTheme);
  document.getElementById('theme-toggle').addEventListener('click', flipTheme);
  watchSystemTheme(syncThemeControls);

  // ── Sound ─────────────────────────────────────────────────────────────────
  document.getElementById('sound-toggle').addEventListener('click', () => {
    const on = toggleSound();
    const btn = document.getElementById('sound-toggle');
    btn.textContent = on ? `🔊 ${t('nav.soundOn')}` : `🔇 ${t('nav.soundOff')}`;
    btn.setAttribute('aria-label', on ? t('nav.mute') : t('nav.unmute'));
  });

  // ── Color swatches ────────────────────────────────────────────────────────
  document.querySelectorAll('.color-swatch').forEach(btn => {
    btn.addEventListener('click', () => {
      applyColorTheme(btn.dataset.c);
      document.querySelectorAll('.color-swatch').forEach(b =>
        b.classList.toggle('active', b.dataset.c === btn.dataset.c)
      );
    });
  });

  // ── Cursor picker ─────────────────────────────────────────────────────────
  document.querySelectorAll('.cursor-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      setCursor(btn.dataset.cur);
      document.querySelectorAll('.cursor-opt').forEach(b =>
        b.classList.toggle('active', b.dataset.cur === btn.dataset.cur)
      );
    });
  });

  // Stats updates happen after first paint so the localStorage scan + counts.json
  // fetch don't block the nav from appearing.
  const idle = window.requestIdleCallback || (cb => setTimeout(cb, 100));
  idle(async () => {
    const { totalDomains, domainsComplete, domainsStarted, totalCorrect, totalWrong } = getNavStats();
    const totalQuestions = await getTotalQuestionCount();

    const textEl = el.querySelector('.nav-stats .nav-stat-text');
    if (textEl) {
      textEl.textContent = domainsComplete > 0
        ? t('nav.statsDoneStarted', { done: domainsComplete, started: domainsStarted })
        : t('nav.statsStarted', { started: domainsStarted, total: totalDomains });
    }
    const correctFill = el.querySelector('.nav-stat-correct-fill');
    const wrongFill   = el.querySelector('.nav-stat-wrong-fill');
    if (correctFill) correctFill.style.width = (totalQuestions ? (totalCorrect / totalQuestions) * 100 : 0) + '%';
    if (wrongFill)   wrongFill.style.width   = (totalQuestions ? (totalWrong   / totalQuestions) * 100 : 0) + '%';

    const rightHTML = (totalCorrect + totalWrong) > 0
      ? `<span class="nav-stat-correct">${t('nav.statCorrect', { count: totalCorrect })}</span><span class="nav-stat-wrong">${t('nav.statWrong', { count: totalWrong })}</span>`
      : `<span class="nav-stat-text">${t('nav.noAnswers')}</span>`;
    const stats = el.querySelector('.nav-stats');
    if (stats) {
      // Replace the trailing placeholder span (last child) with the real labels
      const placeholder = stats.lastElementChild;
      if (placeholder) placeholder.outerHTML = rightHTML;
    }
  });
}
