// The closed helper under a cipher: the alphabet strip (Caesar, Atbash: each code letter over the
// letter it stands for), the rails (rail fence: the code cut into its rails), or the keyword
// under every letter with its shift (Vigenere). All computed from the question.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { cipherDecode } from './cipherDecode.js';
import { railRows } from './railRows.js';

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function helpHtml(q) {
  let body;
  if (q.type === 'caesar' || q.type === 'atbash') {
    const row = [...ABC].map(c => `<span><b>${c}</b><i>${cipherDecode(q.type, q.key, c).toUpperCase()}</i></span>`).join('');
    body = `<p>${esc(t('mc.stripLead'))}</p><div class="mc-strip" lang="en">${row}</div>`;
  } else if (q.type === 'rail') {
    let p = 0;
    const rails = railRows(q.text.length, q.key).map((n, i) => { const s = q.text.slice(p, p + n); p += n; return `<li>${esc(t('mc.railN', { n: i + 1 }))}: <b lang="en">${esc(s)}</b></li>`; }).join('');
    body = `<p>${esc(t('mc.railLead'))}</p><ul class="mc-rails">${rails}</ul>`;
  } else {
    const row = [...q.text].map((c, i) => { const k = q.key[i % q.key.length]; return `<span><b>${c}</b><i>${k}</i><em>${k.charCodeAt(0) - 65}</em></span>`; }).join('');
    body = `<p>${esc(t('mc.vigLead'))}</p><div class="mc-strip mc-vig" lang="en">${row}</div>`;
  }
  return `<details class="mc-help"><summary>${esc(t('mc.helpOpen'))}</summary>${body}</details>`;
}
