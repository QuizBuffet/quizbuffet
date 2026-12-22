// Exam version badge on a test page: "SY0-701 · Updated Dec 2026", plus a second pill when the
// cert announces a version change ("New version coming February 3, 2027"). Shared by the static
// page (scripts/build-seo.mjs, inside #seo-static) and the SPA cert hero (renderCertHeader.js).
// bankDate is the latest commit touching the cert's question bank (data/certifications/<slug>/,
// the same git date the sitemap lastmod uses), written into the light certifications index by
// scripts/build-certs.mjs; never the build day. versionNext is the cert's build-time dated value,
// already resolved ({ kind: 'new'|'outline'|'retire', code?, date, slug? } or null); the date check here
// also hides it in the browser once the day has come, before the next rebuild drops it.
// lang/locale: the build passes the cert's; the browser leaves them to the current UI language.
import { t } from '../../i18n/t.js';
import { fmtDate } from '../../i18n/fmtDate.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NEXT_KEY = { new: 'badge.next', outline: 'badge.outline', retire: 'badge.retires' };

export function examBadgeHtml(cert, { lang, locale, today = new Date().toISOString().slice(0, 10) } = {}) {
  const T = (key, vars) => (lang ? t(key, vars, lang) : t(key, vars));
  const D = (iso, style) => fmtDate(`${iso}T00:00:00Z`, style, locale, { timeZone: 'UTC' });
  const code = cert.code ? `<span translate="no">${esc(cert.code)}</span>` : '';
  const updated = cert.bankDate ? T('badge.updated', { date: D(cert.bankDate, 'monthYear') }) : '';
  const parts = [code, updated].filter(Boolean);
  if (!parts.length) return '';
  let html = `<span class="exam-badge">${parts.join('<span aria-hidden="true"> · </span>')}</span>`;
  const next = cert.versionNext;
  if (next && NEXT_KEY[next.kind] && /^\d{4}-\d{2}-\d{2}$/.test(next.date) && next.date > today) {
    const key = NEXT_KEY[next.kind] + (next.code && next.kind !== 'outline' ? 'Code' : '');
    const text = T(key, { date: D(next.date, 'long'), code: next.code ? `<span translate="no">${esc(next.code)}</span>` : '' });
    // slug: the new version's own test on QuizBuffet, so the pill links straight to it.
    const body = /^[a-z0-9-]+$/.test(next.slug || '') ? `<a class="exam-badge-link" href="/${next.slug}/">${text}</a>` : text;
    html += ` <span class="exam-badge exam-badge-next" data-next="${next.date}">${body}</span>`;
  }
  return html;
}
