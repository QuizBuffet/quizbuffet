// One situation: where we are, the situation, then Rude / Fine / It depends pinned at the bottom.
// A tap counts as the answer; then the buttons stay with "Your answer" and "Our answer" marked, the
// verdict, why, the 1922 quote (or our own question), today's note, Report and Next.
import { t } from '../../i18n/t.js';
import { MN } from '../../data/manners.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { ansLabel } from './ansLabel.js';
import { quoteHtml } from './quoteHtml.js';

function btn(a, i, item, got) {
  const done = got != null;
  const tags = [];
  if (done && a === got) tags.push(t('mn.yours'));
  if (done && a === item.a) tags.push(t('mn.ours'));
  const cls = !done ? '' : a === item.a ? ' mn-is-ours' : a === got ? ' mn-is-miss' : ' mn-is-off';
  const mark = !done ? '' : a === item.a ? '<span class="mn-ic" aria-hidden="true">&#10003;</span>' : a === got ? '<span class="mn-ic" aria-hidden="true">&#10005;</span>' : '';
  return `<button type="button" class="mn-a${cls}" data-ans="${a}"${done ? ' disabled' : ''}><span class="mn-key" aria-hidden="true">${i + 1}</span><span class="mn-al">${mark}${esc(ansLabel(a))}</span>${tags.length ? `<span class="mn-tag">${esc(tags.join(' · '))}</span>` : ''}</button>`;
}

export function runHtml(run, item) {
  const got = run.got[run.i];
  const done = got != null;
  const right = run.got.filter((g, k) => g != null && g === run.items[k].a).length;
  const last = run.i + 1 >= run.items.length;
  const after = done ? `
        <div class="mn-after" role="status">
          <p class="mn-verdict ${got === item.a ? 'mm-ok' : 'mm-no'}">${esc(t(got === item.a ? 'mn.right' : 'mn.wrong'))} <span>${esc(t('mn.yourAnswer', { answer: ansLabel(got) }))}</span> <span>${esc(t('mn.ourAnswer', { answer: ansLabel(item.a) }))}</span></p>
          <p class="mn-why">${esc(item.why)}</p>
          ${quoteHtml(item)}
          ${reportQuestionHtml({ _storageKey: 'skills--manners', id: item.id })}
        </div>` : '';
  return `
      <div class="mm-run mn-run" tabindex="-1">
        <div class="mm-hud"><span>${esc(t('mn.of', { n: run.i + 1, total: run.items.length }))}</span><span>${esc(t('mn.score', { n: right }))}</span></div>
        <p class="mn-s" lang="en">${esc(item.s)}</p>
        ${done ? '' : `<p class="mn-ask">${esc(t('mn.ask'))}</p>`}
        ${after}
        <div class="mn-foot">
          <div class="mn-ans" role="group" aria-label="${esc(t('mn.ask'))}">${MN.ANSWERS.map((a, i) => btn(a, i, item, got)).join('')}</div>
          ${done ? `<button type="button" class="mm-btn mm-btn-gold mn-next" id="mn-next" data-act="next">${esc(t(last ? 'mn.seeScore' : 'mn.next'))}</button>` : `<p class="mn-keys">${esc(t('mn.keys'))}</p>`}
        </div>
      </div>`;
}
