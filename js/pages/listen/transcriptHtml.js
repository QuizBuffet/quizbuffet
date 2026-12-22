// The transcript of one question as written (not the cleaned speech text), one labelled row per
// part: QUESTION, A to D, PAUSE, ANSWER, WHY. Every row is a button carrying data-seg (its index
// in questionScript.js), so a tap reads from that part. The answer and why rows show "Read after
// the pause" and stay disabled until they are read (createListenView.js reveals them), and the
// right choice gets its check only then. Question content carries the copy-credit marker.
import { formatQuizText } from '../../utils/formatQuizText.js';
import { questionRefAttr } from '../../components/copyCredit/questionRefAttr.js';
import { LISTEN_ICONS } from './listenIcons.js';
import { t } from '../../i18n/t.js';
import { signImgHtml } from '../../components/signImg/signImgHtml.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function transcriptHtml(q, segs, pause) {
  const ref = questionRefAttr(q);
  const at = kind => segs.findIndex(s => s.kind === kind);
  const row = (i, cls, pill, body, more = '') => `<button type="button" class="lsn-row ${cls}" data-seg="${i}"${more}${ref}><span class="lsn-pill">${pill}</span><span class="lsn-txt">${body}</span></button>`;
  const later = body => `<span class="lsn-wait">${t('listen.afterPause')}</span><span class="lsn-real" hidden>${body}</span>`;
  const ok = `<span class="lsn-ok" hidden>${LISTEN_ICONS.check}<span class="lsn-vh">${t('listen.rightAnswer')}</span></span>`;
  const opts = q.answers.map(a => {
    const i = segs.findIndex(s => s.kind === 'opt' && s.id === a.id);
    return row(i, 'lsn-opt', `${esc(a.id.toUpperCase())}${ok}`, formatQuizText(a.text), ` data-id="${esc(a.id)}"`);
  }).join('');
  const right = q.answers.find(a => a.id === q.correct);
  const why = at('why') >= 0 ? row(at('why'), 'lsn-why lsn-later', t('listen.whyLabel'), later(formatQuizText(q.explanations[q.correct])), ' disabled') : '';
  return `<div class="lsn-rows">
    ${row(0, 'lsn-q', t('listen.partQuestion'), formatQuizText(q.text))}
    ${signImgHtml(q, { cls: 'q-sign-sm' })}
    ${q.code ? `<pre class="lsn-code"${ref}>${esc(q.code)}</pre>` : ''}
    ${opts}
    ${row(at('gap'), 'lsn-gap', t('listen.partPause'), `<span class="lsn-gap-txt">${t('listen.thinkRow', { count: pause })}</span>`)}
    ${row(at('ans'), 'lsn-ans lsn-later', t('listen.answerLabel'), later(`${esc(String(q.correct).toUpperCase())}. ${formatQuizText(right?.text)}`), ' disabled')}
    ${why}
  </div>`;
}
