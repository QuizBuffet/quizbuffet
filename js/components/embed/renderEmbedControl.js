// "Embed this quiz" on a cert page (#cert-embed): a closed <details>; opening it shows the number
// of questions, the language, the copy-paste code (iframe plus a plain text link outside it,
// see embedCode.js), Copy code and a preview link. Shown only for a test with questions.
import { t } from '../../i18n/t.js';
import { injectEmbedCss } from './injectEmbedCss.js';
import { drawEmbedForm } from './drawEmbedForm.js';

export function renderEmbedControl(cert, totalQ) {
  const el = document.getElementById('cert-embed');
  if (!el) return;
  if (!totalQ) { el.innerHTML = ''; return; }
  injectEmbedCss();
  // Teacher links (/teachers/, see CLAUDE.md) sit beside the embed: both are for people who teach with a test.
  el.innerHTML = `<details class="emb"><summary>${t('embed.title')}</summary><div class="emb-body"></div></details>
    <p class="emb-teach"><a href="/teachers/?t=${cert.slug}">${t('teach.certLink', { name: cert.name })}</a></p>`;
  const details = el.querySelector('details');
  details.addEventListener('toggle', () => {
    if (details.open && !details.dataset.drawn) { details.dataset.drawn = '1'; drawEmbedForm(details.querySelector('.emb-body'), cert); }
  });
}
