// Fills the open "Embed this quiz" box: pickers, the code, Copy code, Preview. The strings of
// the chosen embed language come from the generated js/data/embedStrings.js.
import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { copyText } from '../../pages/daily/copyText.js';
import { embedCode } from './embedCode.js';
import { langLabel } from './langLabel.js';

export async function drawEmbedForm(box, cert) {
  const { EMBED_STRINGS } = await import('../../data/embedStrings.js');
  const own = String(cert.lang || 'en').toLowerCase();
  const langs = Object.keys(EMBED_STRINGS);
  const start = langs.includes(own) ? own : 'en';
  box.innerHTML = `<p>${t('embed.lead', { name: cert.name })}</p>
    <div class="emb-opts">
      <label>${t('embed.count')} <select id="emb-n"><option value="5">5</option><option value="10">10</option></select></label>
      <label>${t('embed.lang')} <select id="emb-lang">${langs.map(l => `<option value="${l}"${l === start ? ' selected' : ''}>${langLabel(l)}</option>`).join('')}</select></label>
    </div>
    <label class="emb-code-label" for="emb-code">${t('embed.codeLabel')}</label>
    <textarea id="emb-code" class="emb-code" rows="5" readonly spellcheck="false"></textarea>
    <div class="emb-row"><button type="button" class="emb-btn" id="emb-copy">${t('embed.copy')}</button>
      <a id="emb-preview" href="#" target="_blank" rel="noopener">${t('embed.preview')}</a>
      <span id="emb-status" class="emb-note" role="status"></span></div>
    <p class="emb-note">${t('embed.keepLink')}</p>`;
  const nSel = box.querySelector('#emb-n'), lSel = box.querySelector('#emb-lang');
  const code = box.querySelector('#emb-code'), status = box.querySelector('#emb-status');
  const update = () => {
    const r = embedCode(cert, Number(nSel.value), lSel.value, own, EMBED_STRINGS);
    code.value = r.code;
    box.querySelector('#emb-preview').href = r.src.replace('https://quizbuffet.com', '');
    status.textContent = '';
  };
  nSel.addEventListener('change', update);
  lSel.addEventListener('change', update);
  code.addEventListener('focus', () => code.select());
  box.querySelector('#emb-copy').addEventListener('click', async () => {
    const ok = await copyText(code.value);
    status.textContent = t(ok ? 'embed.copied' : 'embed.copyFailed');
    if (!ok) code.select();
    else trackEvent('embed_copy', { cert: cert.slug, n: Number(nSel.value), lang: lSel.value });
  });
  update();
}
