// Entry block under a test page's big Start (cert page: the hero CTA in renderCertHeader;
// domain page: the primary button in renderDomainActions): a small button per available
// 'entry' mode, and the Supercharge link that opens a panel with the options (questions per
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

const BOLT = '<svg class="sc-bolt" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9.6 0 2.4 9.2h4.7L5.9 16l7.7-9.6H8.8z"/></svg>';

export function renderModeEntry(certSlug, domainSlug = null) {
  const el = document.getElementById('mode-entry');
  if (!el) return;
  const scope = domainSlug ? 'domain' : 'cert';
  const entry = MODES.filter(m => m.place === 'entry' && m.available && m.scopes.includes(scope));
  const small = entry.length ? `<div class="mode-small">${entry.map(m =>
    `<a href="${modeLaunchUrl(m.id, certSlug, domainSlug)}" class="mode-small-btn" data-mode="${m.id}">${t(m.label)}</a>`).join('')}</div>` : '';
  const { open } = getSupercharge();

  el.innerHTML = `${small}
    <button type="button" class="sc-toggle" aria-expanded="${open}" aria-controls="sc-panel">${BOLT}<span>${t('supercharge.link')}</span></button>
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

  // Mode links are plain hrefs (app.js navigates in-app); this only reports the choice.
  el.addEventListener('click', e => {
    const a = e.target.closest('a[data-mode]');
    if (a) selectMode(a.dataset.mode, certSlug, domainSlug);
  });
}
