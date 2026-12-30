// The cipher menu: the four ciphers with what each one does, a Play button each, and a mix.
import { t } from '../../i18n/t.js';
import { MORSE } from '../../data/morse.js';
import { esc } from '../mentalMath/esc.js';

export function ciphersHtml() {
  const cards = MORSE.CIPHERS.map(c => `<li><b>${esc(t(`mc.c.${c}`))}</b><span>${esc(t(`mc.cwhat.${c}`))}</span><button type="button" class="mm-btn mm-btn-gold" data-act="cipher" data-type="${c}">${esc(t('mc.play'))}</button></li>`).join('');
  return `
      <div class="mc-learn">
        <h2 class="mm-h">${esc(t('mc.mode.cipher'))}</h2>
        <p class="mc-lead">${esc(t('mc.cipherLead'))}</p>
        <div class="mm-big"><button type="button" class="mm-bigbtn mm-go" data-act="cipher" data-type="mix"><span class="mm-bigt">${esc(t('mc.cipherMix'))}</span><span class="mm-bigs">${esc(t('mc.cipherMixSub'))}</span></button></div>
        <ul class="mc-ciphers">${cards}</ul>
        <div class="mm-row"><button type="button" class="mm-btn" data-act="home">${esc(t('mc.back'))}</button></div>
      </div>`;
}
