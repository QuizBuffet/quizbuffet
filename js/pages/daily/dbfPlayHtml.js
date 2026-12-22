// A question of the daily as a page of the Daily Buffet: compact masthead, the run as squares,
// "Column n · domain · difficulty" and #id, the stem as the headline, the four boxes (2x2 on wide
// screens, stacked on phones), then, once checked, the verdict and why. The side column has the
// Ledger, the Streak report, a Notice and "Save this question"; phones read it after the boxes.
// act is the bottom row (Check answer, or Next).
import { formatQuizText } from '../../utils/formatQuizText.js';
import { questionRefAttr } from '../../components/copyCredit/questionRefAttr.js';
import { dbfHeadHtml } from './dbfHeadHtml.js';
import { dbfFootHtml } from './dbfFootHtml.js';
import { dbfSquaresHtml } from './dbfSquaresHtml.js';
import { dbfLedgerHtml } from './dbfLedgerHtml.js';
import { dbfStreakHtml } from './dbfStreakHtml.js';
import { dbfOptsHtml } from './dbfOptsHtml.js';
import { dbfAfterHtml } from './dbfAfterHtml.js';
import { dbfSaveHtml } from './dbfSaveHtml.js';
import { dbfEsc } from './dbfEsc.js';
import { signImgHtml } from '../../components/signImg/signImgHtml.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { t } from '../../i18n/t.js';

export function dbfPlayHtml(ctx, i, act) {
  const run = ctx.practice || ctx.run;
  const q = ctx.qs[i];
  const answered = run.res.length > i;
  const chosen = answered ? run.chosen[i] : ctx.pick;
  const diff = ['easy', 'medium', 'medium-hard', 'hard'].includes(q.difficulty) ? t(`difficulty.${q.difficulty}`) : '';
  const meta = [t('daily.column', { n: fmtNum(i + 1) }), q._domainName ? dbfEsc(q._domainName) : '', diff].filter(Boolean).join(' · ');
  const len = String(q.text).length + (q.code ? 160 : 0);
  const right = run.res.filter(Boolean).length;
  const lab = `${ctx.practice ? `${t('daily.practiceRun')} · ` : ''}${t('daily.runSoFar', { count: right, n: fmtNum(right) })}`;
  const notice = t(ctx.practice ? 'daily.noticePractice' : 'daily.noticeText');
  return `<article class="dbf-sheet dbf-play">
    ${dbfHeadHtml(ctx, false)}
    <div class="dbf-runrow">${dbfSquaresHtml(run.res, ctx.qs.length, answered ? -1 : i)}<span class="dbf-runlab">${lab}</span></div>
    <div class="dbf-grid">
      <div class="dbf-flow">
        <div class="dbf-main">
          <p class="dbf-colhead"><span class="dbf-colmeta">${meta}</span><span translate="no">#${q.id}</span></p>
          ${signImgHtml(q, { cls: 'q-sign-game dbf-sign' })}
          <h2 class="dbf-stem${len > 300 ? ' is-xlong' : len > 150 ? ' is-long' : ''}" tabindex="-1"${questionRefAttr(q)}>${formatQuizText(q.text)}</h2>
          ${q.code ? `<pre class="dbf-code"${questionRefAttr(q)}>${dbfEsc(q.code)}</pre>` : ''}
          <div class="dbf-opts" role="group" aria-label="${t('shell.answerChoices')}">${dbfOptsHtml(q, chosen, answered)}</div>
          ${answered ? dbfAfterHtml(q, chosen) : ''}
        </div>
        <aside class="dbf-side">${dbfLedgerHtml(run, ctx.qs.length)}${dbfStreakHtml(ctx)}
          <section class="dbf-panel dbf-notice"><h3 class="dbf-pt">${t('daily.notice')}</h3><p class="dbf-small">${notice}</p></section>
          ${dbfSaveHtml(q)}</aside>
      </div>
      <div class="dbf-act">${act}</div>
    </div>
    ${dbfFootHtml('daily.footPlay')}
  </article>`;
}
