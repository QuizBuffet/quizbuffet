// The Flashcards card of "Ways to study": a navy card table with a fanned hand. Two periwinkle
// backs and, in front, a real card from this test (a static sample question: its domain and
// keyword, sampleFromCq) that flips on tap to that question's right answer. With no sample yet
// the front card shows its back too. The card count is the real question count (one card each).
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { t } from '../../../i18n/t.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { wsEsc } from './wsEsc.js';

const ARROW = '<span aria-hidden="true">→</span>';

function frontHtml(sample) {
  if (!sample) return '<span class="ws-fc ws-fc-back ws-fc-3"></span>';
  const word = (sample.kw || sample.dom || '').trim();
  const term = word.charAt(0).toUpperCase() + word.slice(1);
  const longest = Math.max(1, ...term.split(/\s+/).map(w => w.length));
  const fs = Math.max(12, Math.min(22, Math.floor(170 / longest), term.length > 24 ? 15 : 22));
  return `<button type="button" class="ws-fc ws-fc-3 ws-flip" aria-pressed="false" aria-label="${t('cert.pvFlipAria')}"><span class="ws-flip-in">
      <span class="ws-face ws-face-f"><span class="ws-idx" aria-hidden="true">A<i></i></span>
        <span class="ws-fc-dom">${wsEsc(sample.dom)}</span><span class="ws-fc-term" style="font-size:${fs}px">${wsEsc(term)}</span><span class="ws-fc-tap">${t('cert.pvFlipCue')}</span></span>
      <span class="ws-face ws-face-b"><span class="ws-fc-dom">${t('cert.pvAnswer')}</span><span class="ws-fc-ans">${wsEsc(sample.answer)}</span></span>
    </span></button>`;
}

export function wsFlashHtml(cert, totalQ, sample) {
  const pill = totalQ ? `<span class="ws-pill ws-pill-yel">${t('cert.pvCards', { count: totalQ, n: fmtNum(totalQ) })}</span>` : '';
  return `<article class="ws-card ws-flash">
      <div class="ws-card-top"><h3 class="ws-h">${t('mode.flashcards')}</h3>${pill}</div>
      <div class="ws-fan"><span class="ws-fc ws-fc-back ws-fc-1" aria-hidden="true"></span><span class="ws-fc ws-fc-back ws-fc-2" aria-hidden="true"></span>${frontHtml(sample)}</div>
      <div class="ws-card-foot"><p class="ws-line">${t('cert.waysFlashLine')}</p>
        <a class="ws-cta ws-cta-or" href="${modeLaunchUrl('flashcards', cert.slug)}" data-mode="flashcards">${t('flash.deal')} ${ARROW}</a></div>
    </article>`;
}
