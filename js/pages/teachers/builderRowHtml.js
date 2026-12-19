// One question in the builder list: a checkbox, its number, topic and difficulty, and the start of its text.
import { esc } from '../class/esc.js';
import { t } from '../../i18n/t.js';

export function builderRowHtml(q, slug, picked) {
  const key = `${slug}|${q._di}|${q.id}`;
  const text = String(q.text).length > 200 ? `${String(q.text).slice(0, 200)}...` : String(q.text);
  const diff = ['easy', 'medium', 'medium-hard', 'hard'].includes(q.difficulty) ? t(`difficulty.${q.difficulty}`) : '';
  return `<li><label class="tch-q"><input type="checkbox" data-k="${key}"${picked ? ' checked' : ''}>
    <span><span class="tch-meta">#${q.id}. ${esc(q._domainName || '')}${diff ? `. ${diff}` : ''}</span> ${esc(text)}</span></label></li>`;
}
