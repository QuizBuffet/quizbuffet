// The transcript of one question as written (not the cleaned speech text): question, choices,
// the thinking line, then the answer and why, which stay hidden until they are read. Every
// part carries data-seg (its index in questionScript.js) for the highlight, and the question
// content carries the copy-credit marker.
import { formatQuizText } from '../../utils/formatQuizText.js';
import { questionRefAttr } from '../../components/copyCredit/questionRefAttr.js';
import { t } from '../../i18n/t.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function transcriptHtml(q, segs) {
  const ref = questionRefAttr(q);
  const at = kind => segs.findIndex(s => s.kind === kind);
  const opts = q.answers.map(a => {
    const i = segs.findIndex(s => s.kind === 'opt' && s.id === a.id);
    return `<li class="lsn-seg lsn-opt" data-seg="${i}" data-id="${esc(a.id)}"${ref}><span class="lsn-letter">${esc(a.id.toUpperCase())}.</span> ${formatQuizText(a.text)}</li>`;
  }).join('');
  const right = q.answers.find(a => a.id === q.correct);
  const why = at('why') >= 0 ? `<p class="lsn-seg lsn-why" data-seg="${at('why')}"${ref}><span class="lsn-lbl">${t('listen.whyLabel')}</span> ${formatQuizText(q.explanations[q.correct])}</p>` : '';
  return `<p class="lsn-seg lsn-q" data-seg="0"${ref}>${formatQuizText(q.text)}</p>
    ${q.code ? `<pre class="q-code"${ref}>${esc(q.code)}</pre>` : ''}
    <ul class="lsn-opts" aria-label="${t('shell.answerChoices')}">${opts}</ul>
    <p class="lsn-seg lsn-gap" data-seg="${at('gap')}" hidden></p>
    <div class="lsn-reveal" hidden>
      <p class="lsn-seg lsn-ans" data-seg="${at('ans')}"${ref}><span class="lsn-lbl">${t('listen.answerLabel')}</span> ${esc(String(q.correct).toUpperCase())}. ${formatQuizText(right?.text)}</p>
      ${why}
    </div>`;
}
