// One situation (owner design 2026-12-30): the top bar, the dots, the situation on a white calling
// card, then Rude / Fine / It depends. A tap counts as the answer; then the stamp lands on the card
// with the verdict, why, the 1922 quote (or our own question), today's note and Report, and Next
// takes the place kept for it under the buttons, so the buttons never move. Before an answer that
// place has "I'm done, show my score" once this sitting has an answer.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { MN } from '../../data/manners.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { rightIn } from './rightIn.js';
import { ansLabel } from './ansLabel.js';
import { ansBtnHtml } from './ansBtnHtml.js';
import { barHtml } from './barHtml.js';
import { dotsHtml } from './dotsHtml.js';
import { quoteHtml } from './quoteHtml.js';
import { stampHtml } from './stampHtml.js';

export function runHtml(run, item) {
  const got = run.got[run.i];
  const done = got != null;
  const right = rightIn(run.items, run.got);
  const last = run.i + 1 >= run.items.length;
  const after = done ? `
            <div class="mn-after" role="status">
              <p class="mn-verdict ${got === item.a ? 'mn-ok' : 'mn-no'}">${esc(t(got === item.a ? 'mn.right' : 'mn.wrong'))}</p>
              <p class="mn-said">${esc(t('mn.yourAnswer', { answer: ansLabel(got) }))} · ${esc(t('mn.ourAnswer', { answer: ansLabel(item.a) }))}</p>
              <p class="mn-why" lang="en">${esc(item.why)}</p>
              ${quoteHtml(item)}
            </div>
            ${reportQuestionHtml({ _storageKey: 'skills--manners', id: item.id })}` : `
            <p class="mn-ask">${esc(t('mn.ask'))}</p>`;
  return `
      <div class="mn-run" tabindex="-1">
        ${barHtml(right)}
        <div class="mn-where">${dotsHtml(run)}<span>${esc(t('mn.of', { n: fmtNum(run.i + 1), total: fmtNum(run.items.length) }))}</span></div>
        <div class="mn-card">
          ${done ? stampHtml(item.a) : ''}
          <div class="mn-scroll" tabindex="0" role="group" aria-label="${esc(t('mn.situation'))}">
            <p class="mn-lab">${esc(t('mn.situation'))}</p>
            <p class="mn-s" lang="en">${esc(item.s)}</p>${after}
          </div>
        </div>
        <div class="mn-foot">
          <div class="mn-ans" role="group" aria-label="${esc(t('mn.ask'))}">${MN.ANSWERS.map((a, i) => ansBtnHtml(a, i, item.a, got)).join('')}</div>
          <div class="mn-slot">${done ? `<button type="button" class="mn-gold mn-next" id="mn-next" data-act="next">${esc(t(last ? 'mn.seeScore' : 'mn.next'))}</button>` : run.i > run.from ? `<button type="button" class="mn-link" data-act="done">${esc(t('mn.imDone'))}</button>` : ''}</div>
          <p class="mn-keys">${esc(t('mn.keys'))}</p>
        </div>
      </div>`;
}
