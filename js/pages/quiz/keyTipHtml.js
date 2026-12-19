// The one-time keyboard tip (owner plan #4): only on computers (a fine pointer that hovers, no
// touch), until the first keyboard answer or Next, the Hide button, or 10 questions shown.
// localStorage qb_keyhint holds how many questions showed it, or 'off' once it is done.
import { t } from '../../i18n/t.js';

export function keyTipHtml() {
  try {
    const seen = localStorage.getItem('qb_keyhint');
    if (seen === 'off') return '';
    const desktop = matchMedia('(pointer: fine) and (hover: hover)').matches
      && !matchMedia('(any-pointer: coarse)').matches && !(navigator.maxTouchPoints > 0);
    if (!desktop) return '';
    const n = Number(seen) || 0;
    localStorage.setItem('qb_keyhint', n + 1 >= 10 ? 'off' : String(n + 1));
    return `<p class="practice-note" id="key-tip"><span>${t('quiz.keyTip')}</span> <button type="button" class="practice-note-hide" data-hide="key" aria-label="${t('quiz.keyTipHideAria')}">${t('pace.hide')}</button></p>`;
  } catch (_) { return ''; }
}
