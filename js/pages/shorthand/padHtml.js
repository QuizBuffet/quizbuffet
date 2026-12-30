// The write-it pad: a canvas the player draws one stroke on (finger, pen or mouse), with Clear,
// the guide switch (a faint model with its start dot; the squares are always as long as K) and
// Check, and Show me the answer for anyone who cannot draw here (counted as missed). Painted and wired by bindPad.js after each draw.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function padHtml(guide, done) {
  return `<div class="sh-padwrap">
          <canvas id="sh-pad" class="sh-pad" role="img" aria-label="${esc(t('sh.padLabel'))}"></canvas>
          <p class="mm-hint sh-padhint">${esc(t(guide ? 'sh.padHint' : 'sh.padNoGuide'))}</p>
        </div>
        ${done ? '' : `<div class="sh-foot">
          <button type="button" class="mm-btn" data-act="clear">${esc(t('sh.clear'))}</button>
          <button type="button" class="mm-btn" data-act="guide" aria-pressed="${guide ? 'true' : 'false'}">${esc(t('sh.guide'))}</button>
          <button type="button" class="mm-btn mm-btn-gold" data-act="check" id="sh-check">${esc(t('sh.check'))}</button>
        </div>
        <div class="mm-row sh-skiprow"><button type="button" class="mm-link" data-act="skipw">${esc(t('sh.skipWrite'))}</button></div>`}`;
}
