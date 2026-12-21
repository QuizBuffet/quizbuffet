// Right column of the cert hero (Runway blueprint): a progress card (ring, state, answered of
// total, the next-step rows, then exam day items, time and passing from `exam` when known) and
// the Daily Challenge card. Needs the full cert (exam); before the domain counts load it is drawn
// with counts [] and totalQ null, numbers shown as '…', so it takes its room in the first paint.
import { nextStepsHtml } from './nextStepsHtml.js';
import { dailyCardHtml } from './dailyCardHtml.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function heroAsideHtml(cert, counts, totalQ, prog, ringSvg) {
  const e = cert.exam || {};
  const facts = [
    [t('cert.examDay'), e.questions !== undefined ? (/^\d+/.test(String(e.questions)) ? t('cert.examItems', { count: parseInt(e.questions, 10), n: fmtNum(parseInt(e.questions, 10)) }) : e.questions) : ''],
    [t('seo.cert.examTime'), typeof e.minutes === 'number' ? t('seo.cert.examMinutes', { count: e.minutes }) : (e.minutes || '')],
    [t('seo.cert.examPassing'), e.passing || ''],
  ].filter(([, v]) => v);
  const started = prog.totalAttempted > 0;
  return `<aside class="cp-aside" aria-label="${t('cert.asideAria')}">
      <div class="cp-prog">
        <div class="cp-prog-top">
          ${ringSvg}
          <div>
            <p class="cp-prog-kick">${started ? t('cert.ringProgress') : t('cert.ringStart')}</p>
            <p class="cp-prog-title">${started ? t('cert.progAnswered', { count: prog.totalAttempted, n: fmtNum(prog.totalAttempted) }) : t('cert.progNone')}</p>
            <p class="cp-prog-sub">${t('cert.progOf', { a: fmtNum(prog.totalAttempted), total: totalQ ? fmtNum(totalQ) : '…', d: fmtNum(prog.domainsDone), domains: fmtNum(cert.domains.length) })}</p>
          </div>
        </div>
        ${nextStepsHtml(cert, counts, totalQ)}
        ${facts.length ? `<dl class="cp-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
      </div>
      ${dailyCardHtml(cert)}
    </aside>`;
}
