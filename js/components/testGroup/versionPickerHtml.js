// "Pick your version" row on a grouped test's cert page: one link per live member of its group,
// the current one marked (aria-current, bold, thicker border). A member in another language shows
// that language's own name ("Español") and carries lang/hreflang. Shared by the static page
// (scripts/build-seo.mjs, inside #seo-static, lang = the cert's) and the SPA hero (renderCertHeader.js,
// lang left to the UI language). '' for a test with no group.
import { t } from '../../i18n/t.js';
import { groupMembers } from '../../utils/testGroup/groupMembers.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function langName(code) {
  try {
    const n = new Intl.DisplayNames([code], { type: 'language' }).of(code);
    return n ? n.charAt(0).toLocaleUpperCase(code) + n.slice(1) : code;
  } catch { return code; }
}

export function versionPickerHtml(cert, certs, { lang } = {}) {
  const members = groupMembers(cert, certs);
  if (!members.length) return '';
  const T = key => (lang ? t(key, {}, lang) : t(key));
  const items = members.map(c => {
    const l = c.lang || 'en';
    const other = l !== (cert.lang || 'en');
    const label = `${esc(c.name)}${l !== 'en' ? ` <span class="tg-lang">(${esc(langName(l))})</span>` : ''}`;
    const attrs = other ? ` lang="${esc(l)}" hreflang="${esc(l)}"` : '';
    return c.slug === cert.slug
      ? `<li><a class="tg-opt tg-cur" href="/${c.slug}/" aria-current="page"${attrs}>${label}</a></li>`
      : `<li><a class="tg-opt" href="/${c.slug}/"${attrs}>${label}</a></li>`;
  }).join('');
  return `<nav class="tg-pick" aria-label="${esc(T('group.aria'))}"><p class="tg-label">${esc(T('group.pick'))}</p><ul class="tg-list">${items}</ul></nav>`;
}
