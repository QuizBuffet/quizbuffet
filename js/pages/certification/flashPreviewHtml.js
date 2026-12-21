// Flashcards preview card: the deck size (one card per question), one real card from this test
// (a sample question, sampleFromCq) that flips on tap, the two grades the deck really uses, and
// "Open the deck". With no sample yet the card shows the mode's one-line pitch instead.
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function flashPreviewHtml(cert, totalQ, sample) {
  const count = totalQ ? `<span class="cp-chip">${t('cert.pvCards', { count: totalQ, n: fmtNum(totalQ) })}</span>` : '';
  const card = sample
    ? `<button type="button" class="cp-flip" aria-pressed="false" aria-label="${t('cert.pvFlipAria')}">
        <span class="cp-flip-in">
          <span class="cp-flip-face cp-flip-front"><span class="cp-flip-kick">${esc(sample.dom)}</span><span class="cp-flip-q">${esc(sample.text)}</span><span class="cp-flip-cue">${t('cert.pvFlipCue')}</span></span>
          <span class="cp-flip-face cp-flip-back"><span class="cp-flip-kick">${t('cert.pvAnswer')}</span><span class="cp-flip-q">${esc(sample.answer)}</span>
            <span class="cp-flip-grades" aria-hidden="true"><span>${t('flash.didnt')}</span><span class="cp-flip-good">${t('flash.knew')}</span></span></span>
        </span></button>`
    : `<p class="cp-pv-lead">${t('mode.flashcardsSub')}</p>`;
  return `<article class="cp-pv cp-pv-flash">
      <div class="cp-pv-head"><h2 class="cp-pv-title">${t('mode.flashcards')}</h2>${count}</div>
      ${card}
      <a class="cp-btn cp-btn-ink cp-pv-go" href="${modeLaunchUrl('flashcards', cert.slug)}" data-mode="flashcards">${t('cert.pvOpenDeck')} <span aria-hidden="true">→</span></a>
    </article>`;
}
