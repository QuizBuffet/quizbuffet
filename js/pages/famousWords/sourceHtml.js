// Where a line comes from, shown after every answer: the document, its year, who said or wrote it,
// and a link to the official transcript (opens in a new tab).
import { t } from '../../i18n/t.js';
import { FW } from '../../data/famousWords.js';
import { esc } from '../mentalMath/esc.js';

export function sourceHtml(doc) {
  const host = FW.HOSTS[new URL(doc.url).hostname];
  return `<p class="fw-src"><b lang="en">${esc(doc.title)}</b>, ${doc.year}. <span lang="en">${esc(doc.who)}</span>. <a href="${esc(doc.url)}" target="_blank" rel="noopener">${esc(t('fw.readAt', { site: t(`fw.host.${host}`) }))}</a></p>`;
}
