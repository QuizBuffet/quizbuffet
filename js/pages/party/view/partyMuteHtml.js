// The sound toggle for the game bar (Make it social): a speaker icon button with aria-pressed,
// reading and writing the site's one sound setting (utils/soundPref.js).
import { getSoundEnabled } from '../../../utils/soundPref.js';
import { t } from '../../../i18n/t.js';

const ON = '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M2 6h2.5L8 3v10L4.5 10H2z"/><path fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9"/></svg>';
const OFF = '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M2 6h2.5L8 3v10L4.5 10H2z"/><path fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" d="M10.5 6l4 4M14.5 6l-4 4"/></svg>';

export function partyMuteHtml() {
  const on = getSoundEnabled();
  return `<button type="button" class="gs-tool party-mute" aria-pressed="${!on}" aria-label="${t('party.mute')}" title="${t('party.mute')}">${on ? ON : OFF}</button>`;
}
