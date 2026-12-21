// "00 Ways to study" under the cert hero (#cert-ways): the Flashcards and Make it social card
// tables, then the Supercharge tiles. Redrawn when the question count or the sample question
// arrives (same height, so nothing shifts); wires the sample card flip, the Embed tile (opens the
// embed control) and mode_selected for every mode link. Unlock all in the hero's Supercharge panel
// (qb-supercharge-change) redraws it with the locked tiles open.
import { cpHeadHtml } from './cpHeadHtml.js';
import { wsFlashHtml } from './ways/wsFlashHtml.js';
import { wsSocialHtml } from './ways/wsSocialHtml.js';
import { wsScHtml } from './ways/wsScHtml.js';
import { openEmbedControl } from './openEmbedControl.js';
import { selectMode } from '../../utils/selectMode.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function renderCertWays(cert, totalQ, sample) {
  const el = document.getElementById('cert-ways');
  if (!el) return;
  el._ws = [cert, totalQ, sample];
  if (!window.__qbWsBound) {
    window.__qbWsBound = true;
    window.addEventListener('qb-supercharge-change', () => {
      const cur = document.getElementById('cert-ways');
      if (cur?._ws) renderCertWays(...cur._ws);
    });
  }
  const note = totalQ ? t('cert.waysNote', { count: totalQ, n: fmtNum(totalQ) }) : t('cert.waysNoteAll');
  el.innerHTML = cpHeadHtml(t('cert.waysTitle'), 'ways', note)
    + `<div class="ws-big">${wsFlashHtml(cert, totalQ, sample)}${wsSocialHtml(cert)}</div>${wsScHtml(cert)}`;
  if (el.dataset.bound) return;
  el.dataset.bound = '1';
  el.addEventListener('click', e => {
    const flip = e.target.closest('.ws-flip');
    if (flip) flip.setAttribute('aria-pressed', String(flip.getAttribute('aria-pressed') !== 'true'));
    if (e.target.closest('[data-open-embed]')) { e.preventDefault(); openEmbedControl(); }
    const a = e.target.closest('a[data-mode]');
    if (a) selectMode(a.dataset.mode, cert.slug, null);
  });
}
