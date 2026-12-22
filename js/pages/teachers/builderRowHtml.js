// One question in the builder list: a checkbox, its number, topic and difficulty, the sign it shows (a
// thumbnail), and the start of its text.
import { esc } from '../class/esc.js';
import { t } from '../../i18n/t.js';
import { signImgHtml } from '../../components/signImg/signImgHtml.js';

export function builderRowHtml(q, slug, picked) {
  const key = `${slug}|${q._di}|${q.id}`;
  const text = String(q.text).length > 200 ? `${String(q.text).slice(0, 200)}...` : String(q.text);
  const diff = ['easy', 'medium', 'medium-hard', 'hard'].includes(q.difficulty) ? t(`difficulty.${q.difficulty}`) : '';
  return `<li><label class="tch-q"><input type="checkbox" data-k="${key}"${picked ? ' checked' : ''}>${signImgHtml(q, { cls: 'q-sign-xs' })}
    <span><span class="tch-meta">#${q.id}. ${esc(q._domainName || '')}${diff ? `. ${diff}` : ''}</span> ${esc(text)}</span></label></li>`;
}
