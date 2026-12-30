// The answer controls, by kind: Same / Opposite, True / False, the four analogy words (keys 1 to
// 4), or the number box with the big on-screen pad (shared with Mental math) and Check.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { keypadHtml } from '../mentalMath/keypadHtml.js';

const btn = (v, label, i) => `<button type="button" class="mm-bigbtn at-pick" data-pick="${v}"><span class="at-key" aria-hidden="true">${i}</span> ${esc(label)}</button>`;

export function choicesHtml(partId, item) {
  if (partId === 'opp') return `<div class="at-picks at-two">${btn('s', t('at.same'), 1)}${btn('o', t('at.opposite'), 2)}</div>`;
  if (partId === 'sent') return `<div class="at-picks at-two">${btn('t', t('at.true'), 1)}${btn('f', t('at.false'), 2)}</div>`;
  if (partId === 'anal') return `<div class="at-picks at-four" lang="en">${item.ch.map((w, i) => btn(i, w, i + 1)).join('')}</div>`;
  return `<form class="mm-form" data-form="answer" autocomplete="off">
          <label class="mm-sr" for="mm-in">${esc(t('at.answer'))}</label>
          <input id="mm-in" class="mm-in" type="text" inputmode="numeric" pattern="[0-9,]*" maxlength="7" enterkeyhint="go">
          <button type="submit" class="mm-btn mm-btn-gold">${esc(t('at.check'))}</button>
        </form>
        ${keypadHtml(false)}`;
}
