// One question of a round, full screen: the top line (mode, place, right so far), the question,
// then the answer controls: four choices or the table (Find it). A tap is the answer. Once
// answered: right or not in words, what the player picked and the right answer, the element's
// facts, Report and Next; the choices stay marked (Right answer, Your pick). On phones the
// choices and Next sit pinned at the bottom.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { elementOf } from './elementOf.js';
import { choiceText } from './choiceText.js';
import { promptHtml } from './promptHtml.js';
import { tableHtml } from './tableHtml.js';
import { factsHtml } from './factsHtml.js';

function choicesHtml(q, got) {
  const done = got !== undefined;
  return `<div class="pt-picks">${q.ch.map((z, i) => {
    const m = done && z === q.z ? 'ok' : done && z === got ? 'no' : '';
    const tag = m === 'ok' ? `<i class="pt-ptag">&#10003; ${esc(t('pt.tagRight'))}</i>` : m === 'no' ? `<i class="pt-ptag">&#10007; ${esc(t('pt.tagYours'))}</i>` : '';
    return `<button type="button" class="pt-pick${m ? ` pt-${m}` : ''}" data-act="pick" data-z="${z}"${done ? ' disabled' : ''}><span class="pt-k" aria-hidden="true">${i + 1}</span><span class="pt-pt"${q.kind === 'name' ? ' translate="no"' : ''}>${esc(choiceText(q.kind, z))}</span>${tag}</button>`;
  }).join('')}</div>`;
}

function afterHtml(run, q, got) {
  if (got === undefined) return '';
  const ok = got === q.z;
  const shown = z => (q.kind === 'find' ? `${elementOf(z).s} · ${elementOf(z).n}` : choiceText(q.kind, z));
  return `<p class="mm-verdict ${ok ? 'mm-ok' : 'mm-no'}"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(t(ok ? 'pt.right' : 'pt.wrong'))}</p>
        <p class="pt-yours">${esc(t('pt.yourAnswer', { a: shown(got) }))}</p>
        ${ok ? '' : `<p class="pt-yours">${esc(t('pt.rightAnswer', { a: shown(q.z) }))}</p>`}
        ${factsHtml(elementOf(q.z))}
        ${reportQuestionHtml({ _storageKey: `periodic-table--${q.kind}`, id: q.z })}`;
}

export function runHtml(run) {
  const q = run.list[run.i];
  const got = run.got[run.i];
  const done = got !== undefined;
  const right = run.got.filter((g, i) => g === run.list[i].z).length;
  const mark = done ? { [q.z]: 'ok', ...(got !== q.z ? { [got]: 'no' } : {}) } : {};
  const last = run.i + 1 >= run.list.length;
  const next = done ? `<button type="button" class="mm-btn mm-btn-gold pt-next" data-act="next" id="pt-next">${esc(t(last ? 'pt.finish' : 'pt.next'))}</button>` : '';
  const controls = q.kind === 'find'
    ? `${tableHtml({ upTo: run.upTo, act: 'cell', mark, done })}${done ? '' : `<p class="pt-note pt-swipe">${esc(t('pt.scrollHint'))}</p>`}`
    : '';
  return `
      <div class="mm-run pt-run pt-run-${q.kind}">
        <div class="mm-hud"><span>${esc(t(`pt.mode.${run.mode}`))}</span><span>${esc(t('pt.of', { n: run.i + 1, total: run.list.length }))}</span><span>${esc(t('pt.rightSoFar', { n: fmtNum(right) }))}</span></div>
        <div class="pt-q">${promptHtml(q)}</div>
        ${controls}
        <div class="pt-after" id="pt-after" aria-live="polite">${afterHtml(run, q, got)}</div>
        <div class="pt-dock">${q.kind === 'find' ? '' : choicesHtml(q, got)}${next}</div>
      </div>`;
}
