// The three preview cards under the cert hero (#cert-previews): Flashcards, Make it social and
// Supercharge. Redrawn when the question count or the sample question arrives; wires the card
// flip, the "Embed this quiz" tile (opens the embed control) and mode_selected for mode links.
import { flashPreviewHtml } from './flashPreviewHtml.js';
import { socialPreviewHtml } from './socialPreviewHtml.js';
import { scPreviewHtml } from './scPreviewHtml.js';
import { openEmbedControl } from './openEmbedControl.js';
import { selectMode } from '../../utils/selectMode.js';

export function renderCertPreviews(cert, totalQ, sample) {
  const el = document.getElementById('cert-previews');
  if (!el) return;
  el.className = 'cp-previews';
  el.innerHTML = flashPreviewHtml(cert, totalQ, sample) + socialPreviewHtml(cert) + scPreviewHtml(cert);
  if (el.dataset.bound) return;
  el.dataset.bound = '1';
  el.addEventListener('click', e => {
    const flip = e.target.closest('.cp-flip');
    if (flip) flip.setAttribute('aria-pressed', String(flip.getAttribute('aria-pressed') !== 'true'));
    if (e.target.closest('[data-open-embed]')) { e.preventDefault(); openEmbedControl(); }
    const a = e.target.closest('a[data-mode]');
    if (a) selectMode(a.dataset.mode, cert.slug, null);
  });
}
