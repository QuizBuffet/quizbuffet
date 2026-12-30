// A line saying the sound is off (the site sound setting), so codes are only shown; empty when
// the sound is on. The build passes on = true (nothing is known about the visitor yet).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function soundNoteHtml(on) {
  return on ? '' : `<p class="mc-quiet" role="note">${esc(t('mc.soundOff'))}</p>`;
}
