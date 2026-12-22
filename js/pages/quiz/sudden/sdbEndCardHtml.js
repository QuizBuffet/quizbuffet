// The cream card for a missed question (heart-saved screen and run over): title, the stem (and
// code), every choice marked with an icon and words (Right answer, Your pick), why the right
// answer is right, why the pick was not (or that time ran out), where it can be reviewed, and
// Report. Carries the copy-credit marker.
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { questionRefAttr } from '../../../components/copyCredit/questionRefAttr.js';
import { reportQuestionHtml } from '../../../components/reportQuestion/reportQuestionHtml.js';
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';
import { t } from '../../../i18n/t.js';
import { signImgHtml } from '../../../components/signImg/signImgHtml.js';
import { CHECK, CROSS } from './sdbIcons.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function sdbEndCardHtml(q, chosen, title, domainName) {
  const ref = questionRefAttr(q);
  const { cert, domain } = splitStorageKey(q._storageKey);
  const letterOf = id => String.fromCharCode(65 + q.answers.findIndex(a => a.id === id));
  const marks = q.answers.map((a, i) => {
    const right = a.id === q.correct;
    const pick = a.id === chosen;
    const tag = right ? t('sd.rightTag') : pick ? t('sd.pickTag') : '';
    return `<li class="sdb-mark ${right ? 'is-right' : 'is-wrong'}${pick ? ' is-pick' : ''}">${right ? CHECK : CROSS}<span class="sdb-mark-t"><span translate="no">${String.fromCharCode(65 + i)}.</span> ${formatQuizText(a.text)}</span>${tag ? `<span class="sdb-mark-tag">${tag}</span>` : ''}</li>`;
  }).join('');
  const pickWhy = chosen && chosen !== q.correct
    ? `<p class="sdb-exp"><b>${t('sd.whyPick', { letter: letterOf(chosen) })}</b> ${formatQuizText(q.explanations[chosen])}</p>`
    : `<p class="sdb-exp">${t('sd.noAnswer')}</p>`;
  const link = `<a href="/${cert}/${domain}/">${esc(q._domainName || domainName || domain)}</a>`;
  return `<section class="sdb-qend"${ref}>
    <h2 class="sdb-lab sdb-qend-t">${title}</h2>
    ${signImgHtml(q, { cls: 'q-sign-sm' })}<p class="sdb-qend-q">${formatQuizText(q.text)}</p>${q.code ? `<pre class="sdb-code">${esc(q.code)}</pre>` : ''}
    <ul class="sdb-marks">${marks}</ul>
    <p class="sdb-exp"><b>${t('sd.whyRight', { letter: letterOf(q.correct) })}</b> ${formatQuizText(q.explanations[q.correct])}</p>
    ${pickWhy}
    <p class="sdb-exp sdb-note">${t('sd.reviewNote', { domain: link })}</p>
    ${reportQuestionHtml(q)}
  </section>`;
}
