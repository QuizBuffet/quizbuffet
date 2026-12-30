// The answer controls, pinned at the bottom on phones: four characters to pick (Read it; a tap
// is the answer), the big key with Clear and Check (Tap it), or the word box and Check (Ciphers).
// Once answered they stay on screen, disabled, with the player's own pick marked.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { charName } from './charName.js';

export function controlsHtml(q, run) {
  const done = run.answered, dis = done ? ' disabled' : '';
  const got = run.got[run.i];
  if (q.kind === 'read') return `<div class="mc-dock"><div class="mc-picks">${q.choices.map((c, i) => {
    const mark = done && c === q.ans ? ' mc-right' : done && c === got ? ' mc-wrong' : '';
    return `<button type="button" class="mm-bigbtn mc-pick${mark}" data-pick="${esc(c)}"${dis}${done && c === got ? ' aria-pressed="true"' : ''}><span class="at-key" aria-hidden="true">${i + 1}</span> ${charName(c)}</button>`;
  }).join('')}</div></div>`;
  if (q.kind === 'tap') return `<div class="mc-dock">
        <button type="button" class="mc-key" id="mc-key"${dis}><span>${esc(t('mc.key'))}</span><small>${esc(t('mc.keySub'))}</small></button>
        <div class="mc-keyrow"><button type="button" class="mm-btn" data-act="clear"${dis}>${esc(t('mc.clear'))}</button><button type="button" class="mm-btn mm-btn-gold" data-act="send"${dis || (run.sent ? '' : ' disabled')}>${esc(t('mc.check'))}</button></div>
        <p class="mm-hint">${esc(t('mc.tapHint'))}</p>
      </div>`;
  return `<div class="mc-dock"><form class="mm-form" data-form="cipher" autocomplete="off">
          <label class="mm-sr" for="mc-in">${esc(t('mc.answer'))}</label>
          <input id="mc-in" class="mm-in mc-in" type="text" lang="en" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="12" enterkeyhint="go" placeholder="${esc(t('mc.typeWord'))}"${done ? ` disabled value="${esc(got || '')}"` : ''}>
          <button type="submit" class="mm-btn mm-btn-gold"${dis}>${esc(t('mc.check'))}</button>
        </form></div>`;
}
