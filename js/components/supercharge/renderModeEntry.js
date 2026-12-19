// Entry block under a test page's big Start (cert page: the hero CTA in renderCertHeader;
// domain page: the primary button in renderDomainActions): one row of two pill buttons, one
// per available 'entry' mode ("Make it social") and Supercharge, which opens a panel with the options (questions per
// session; difficulty on domain pages) and every other mode. The panel is closed by default
// and its open state is remembered (qb_supercharge).
import { MODES } from '../../data/modes.js';
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { selectMode } from '../../utils/selectMode.js';
import { getSupercharge } from '../../storage/getSupercharge.js';
import { setSupercharge } from '../../storage/setSupercharge.js';
import { renderSuperchargeModes } from './renderSuperchargeModes.js';
import { renderSessionSizePicker } from '../../pages/certification/renderSessionSizePicker.js';
import { renderDifficultyPicker } from '../../pages/domain/renderDifficultyPicker.js';
import { t } from '../../i18n/t.js';

import { ORBIT_ICON, BOLT_ICON, CHEVRON, FLASH_ICON } from './modeEntryIcons.js';

// Icon and one-line subtitle per entry mode; a mode not listed gets just its label.
const ENTRY_LOOK = { social: { icon: ORBIT_ICON, sub: 'mode.socialSub' }, flashcards: { icon: FLASH_ICON, sub: 'mode.flashcardsSub' } };
const pill = (icon, label, sub) => `<span class="mode-ico">${icon}</span>
  <span class="mode-txt"><span class="mode-label">${label}</span>${sub ? `<span class="mode-sub">${sub}</span>` : ''}</span>`;

export function renderModeEntry(certSlug, domainSlug = null) {
  const el = document.getElementById('mode-entry');
  if (!el) return;
  const scope = domainSlug ? 'domain' : 'cert';
  const entry = MODES.filter(m => m.place === 'entry' && m.available && m.scopes.includes(scope));
  const small = entry.map(m => {
    const look = ENTRY_LOOK[m.id] || {};
    return `<a href="${modeLaunchUrl(m.id, certSlug, domainSlug)}" class="mode-pill mode-${m.id}" data-mode="${m.id}">${pill(look.icon || '', t(m.label), look.sub ? t(look.sub) : '')}</a>`;
  }).join('');
  const { open } = getSupercharge();

  el.innerHTML = `<div class="mode-row">${small}
    <button type="button" class="mode-pill sc-toggle" aria-expanded="${open}" aria-controls="sc-panel">${pill(BOLT_ICON, t('supercharge.link'), t('supercharge.sub'))}${CHEVRON}</button></div>
    <div class="sc-panel" id="sc-panel"${open ? '' : ' hidden'}>
      <div id="session-size-picker"></div>
      ${domainSlug ? '<div id="difficulty-picker"></div>' : ''}
      <div class="sc-modes"></div>
    </div>`;

  renderSessionSizePicker(() => {});
  if (domainSlug) renderDifficultyPicker();
  renderSuperchargeModes(el.querySelector('.sc-modes'), certSlug, domainSlug);

  const toggle = el.querySelector('.sc-toggle');
  const panel = el.querySelector('#sc-panel');
  toggle.addEventListener('click', () => {
    const next = panel.hidden;
    panel.hidden = !next;
    toggle.setAttribute('aria-expanded', String(next));
    setSupercharge({ open: next });
  });

  // The icon loops pause while the buttons are off screen (and never run with reduced motion).
  el._qbIo?.disconnect();
  if ('IntersectionObserver' in window) {
    el._qbIo = new IntersectionObserver(([e]) => el.classList.toggle('mode-off', !e.isIntersecting));
    el._qbIo.observe(el);
  }

  // Mode links are plain hrefs (app.js navigates in-app); this only reports the choice.
  el.addEventListener('click', e => {
    const a = e.target.closest('a[data-mode]');
    if (a) selectMode(a.dataset.mode, certSlug, domainSlug);
  });
}
