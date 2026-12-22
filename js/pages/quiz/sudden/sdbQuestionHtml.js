// The question card and its four answer tiles. Card: the timer ring (when on), "Q n · domain",
// the question's own difficulty, #id and the flag, the stem (and code) in a box that scrolls on
// its own when long, and the hint once used. Tiles: letter A to D in the written order (Sudden
// Death never shuffles), the text, and a tag that names the state in words once marked.
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { questionRefAttr } from '../../../components/copyCredit/questionRefAttr.js';
import { getFlaggedQuestions } from '../../../storage/getFlaggedQuestions.js';
import { firstSentence } from '../../../utils/firstSentence.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { FLAG } from './sdbIcons.js';
import { signImgHtml } from '../../../components/signImg/signImgHtml.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const code = (c, cls = '') => (c ? `<pre class="sdb-code${cls}">${esc(c)}</pre>` : '');

export function sdbQuestionHtml(ctx, q) {
  const { run } = ctx;
  const ref = questionRefAttr(q);
  const diff = ['easy', 'medium', 'medium-hard', 'hard'].includes(q.difficulty) ? q.difficulty : '';
  const flagged = getFlaggedQuestions(q._storageKey).includes(q.id);
  const ring = run.cur.deadline ? `<div class="sdb-ring" id="sdb-ring" aria-hidden="true"><svg viewBox="0 0 44 44"><circle class="sdb-ring-t" cx="22" cy="22" r="19" pathLength="100"/><circle class="sdb-ring-p" cx="22" cy="22" r="19" pathLength="100"/></svg><span class="sdb-ring-n"></span></div>` : '';
  const hint = run.cur.hint ? `<p class="sdb-hint"><b>${t('sd.hintLabel')}</b> ${formatQuizText(firstSentence(q.explanations[q.correct]))}</p>` : '';
  const removed = run.cur.removed || [];
  const len = String(q.text).length + (q.code ? 120 : 0);
  const tiles = q.answers.map((a, i) => {
    const out = removed.includes(a.id);
    const letter = String.fromCharCode(65 + i);
    return `<button type="button" class="sdb-tile${out ? ' sdb-out' : ''}" data-id="${a.id}"${ref}${out ? ' disabled' : ''} aria-label="${t('quiz.answerAria', { letter, text: esc(a.text) })}${out ? `, ${t('sd.removed')}` : ''}">
      <span class="sdb-let" translate="no">${letter}</span><span class="sdb-ttext">${formatQuizText(a.text)}${code(a.code, ' sdb-code-a')}</span><span class="sdb-tag">${out ? t('sd.removed') : ''}</span></button>`;
  }).join('');
  return `<section class="sdb-qcard${ring ? ' has-ring' : ''}">${ring}<div class="sdb-qbody">
      <div class="sdb-qhead"><span class="sdb-qchip">${esc(t('sd.qChip', { n: fmtNum((run.log || '').length + 1), domain: q._domainName || ctx.domainName }))}</span>${diff ? `<span class="sdb-diff">${t(`difficulty.${diff}`)}</span>` : ''}
        <span class="sdb-qid">#${q.id}<button type="button" class="sdb-flag${flagged ? ' is-on' : ''}" id="sdb-flag" aria-pressed="${flagged}" aria-label="${t(flagged ? 'quiz.unflagAria' : 'quiz.flagAria')}" title="${t('quiz.flagTitle')}">${FLAG}</button></span></div>
      <div class="sdb-qtext">${signImgHtml(q, { cls: 'q-sign-game' })}<p class="sdb-stem${len > 360 ? ' sdb-xlong' : len > 180 ? ' sdb-long' : ''}"${ref}>${formatQuizText(q.text)}</p>${code(q.code)}${hint}</div>
    </div></section>
    <div class="sdb-tiles" role="group" aria-label="${t('shell.answerChoices')}">${tiles}</div>`;
}
