// The sound on/off button of the game bar (owner's sound sheet: keep it visible on the game
// screen): a speaker icon, aria-pressed = sound on, the state in words for screen readers. It
// flips the site sound setting (bindMm, act "sound").
import { t } from '../../i18n/t.js';
import { getSoundEnabled } from '../../utils/soundPref.js';
import { esc } from './esc.js';

const ON = '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
const OFF = '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M17 9.5l5 5M22 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';

export function soundBtnHtml() {
  const on = getSoundEnabled();
  return `<button type="button" class="mg-snd" data-act="sound" aria-pressed="${on}" aria-label="${esc(`${t('nav.sound')}: ${t(on ? 'nav.soundOn' : 'nav.soundOff')}`)}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">${on ? ON : OFF}</svg></button>`;
}
