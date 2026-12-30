// A question: the finished knot ("which knot is this?") or a job ("which knot for this job?"),
// four choices pinned at the bottom until one is tapped (a tap is the answer). Then right or not
// in words and icons, the right answer and what it is for, Report, and the way on (`foot`).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { knotSvg } from './knotSvg.js';
import { finFig } from './finFig.js';
import { knotName } from './knotName.js';
import { choiceHtml } from './choiceHtml.js';

export function questionHtml(q, top, foot) {
  const ask = q.kind === 'name'
    ? `<h2 class="kn-q">${esc(t('kn.qName'))}</h2><div class="kn-fig">${knotSvg(finFig(q.ref), esc(t('kn.figLabel')))}</div>`
    : `<h2 class="kn-q">${esc(t('kn.qJob'))}</h2><p class="kn-job">${esc(t(`kn.job.${q.ref}`))}</p>`;
  const choices = `<div class="kn-chs">${q.choices.map((id, i) => choiceHtml(q, id, i)).join('')}</div>`;
  if (q.got === null) return `
      <div class="kn-run">
        <p class="kn-top">${esc(top)}</p>
        ${ask}
        <div class="kn-foot">${choices}</div>
      </div>`;
  const ok = q.got === q.right;
  return `
      <div class="kn-run">
        <p class="kn-top">${esc(top)}</p>
        ${ask}
        <p class="kn-verdict ${ok ? 'kn-ok' : 'kn-no'}" role="status"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(t(ok ? 'kn.right' : 'kn.wrong'))}</p>
        <p class="kn-yours">${esc(t('kn.yours', { a: knotName(q.got) }))}</p>
        ${ok ? '' : `<p class="kn-rightis">${esc(t('kn.rightIs', { a: knotName(q.right) }))}</p>`}
        <p class="kn-use"><b>${esc(knotName(q.right))}:</b> ${esc(t(`kn.k.${q.right}.use`))}</p>
        ${choices}
        ${reportQuestionHtml({ _storageKey: `knots--${q.kind}`, id: q.ref })}
        <div class="kn-foot kn-steps">${foot}</div>
      </div>`;
}
