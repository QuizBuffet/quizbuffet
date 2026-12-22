// The question: its prompt, then a text box with Check (typing) or four numbered choices.
// After answering, the box is read-only and the choices are marked in words, never colour alone.
import { t } from '../../i18n/t.js';
import { sntEsc } from './sntEsc.js';
import { sntStepText } from './sntStepText.js';

const INPUTMODE = { ip: 'decimal', mask: 'decimal', count: 'numeric', prefix: 'text', dec: 'numeric', bin: 'numeric', hex: 'text' };

export function sntAskHtml(ctx) {
  const q = ctx.q;
  const prompt = `<p class="snt-prompt" id="snt-prompt">${sntStepText(q.prompt)}</p>`;
  if (ctx.mode[ctx.drill] === 'type' && q.input !== 'choice') {
    return `<form class="snt-ask" data-ask novalidate>
      ${prompt}
      <div class="snt-type">
        <label class="snt-sr" for="snt-in">${t('snt.yourAnswer')}</label>
        <input id="snt-in" class="snt-in" type="text" inputmode="${INPUTMODE[q.input]}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="snt-prompt snt-fmt snt-err" value="${sntEsc(ctx.typed)}"${ctx.done ? ' readonly' : ''}>
        ${ctx.done ? '' : `<button type="submit" class="snt-check">${t('snt.check')}</button>`}
      </div>
      <p class="snt-fmt" id="snt-fmt">${t(`snt.fmt.${q.input}`)}</p>
      <p class="snt-err" id="snt-err" role="alert">${ctx.err ? t('snt.badFormat') : ''}</p>
    </form>`;
  }
  return `<div class="snt-ask">
    ${prompt}
    <div class="snt-choices" role="group" aria-labelledby="snt-prompt">${q.choices.map((c, i) => {
      const right = ctx.done && c === q.answer;
      const mine = ctx.done && c === ctx.picked && c !== q.answer;
      const tag = right ? `<span class="snt-tag">${t('snt.rightPick')}</span>` : mine ? `<span class="snt-tag">${t('snt.yourPick')}</span>` : '';
      return `<button type="button" class="snt-choice${right ? ' snt-is-right' : ''}${mine ? ' snt-is-wrong' : ''}" data-choice="${i}"${ctx.done ? ' aria-disabled="true"' : ''}><span class="snt-num" aria-hidden="true">${i + 1}</span><span class="snt-ctext">${sntEsc(c)}</span>${tag}</button>`;
    }).join('')}</div>
  </div>`;
}
