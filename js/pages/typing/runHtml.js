// The typing surface for a run: its title and Stop, the live speed, accuracy and wrong-key
// counts with the streak and the heat badge (paintHeat.js), the text (one span per character) under an invisible text box that takes the keys,
// the "Next key" line and the keyboard guide.
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { typEsc } from './typEsc.js';
import { textHtml } from './textHtml.js';
import { keyboardHtml } from './keyboardHtml.js';
import { nextKeyHtml } from './nextKeyHtml.js';
import { kbOf } from './kbOf.js';

export function runHtml(ctx) {
  const run = ctx.run;
  return `<div class="typ-run">
      <div class="typ-run-head">
        <h3 class="typ-h typ-run-title" tabindex="-1">${typEsc(run.title)}</h3>
        <button type="button" class="typ-btn2" data-act="leave">${t('typ.leave')}</button>
      </div>
      <p class="typ-stats"><span id="typ-wpm">${t('typ.statWpm', { wpm: 0 })}</span><span id="typ-acc">${t('typ.statAcc', { acc: fmtPct(100) })}</span><span id="typ-errs">${t('typ.statErr', { count: 0 })}</span><span id="typ-streak" class="typ-streak"></span><span id="typ-heat" class="typ-heat"></span></p>
      <div class="typ-box" id="typ-box">
        <div class="typ-text" id="typ-text"${run.lang ? ` lang="${run.lang}"` : ''}>${textHtml(run.text)}</div>
        <textarea class="typ-in" id="typ-in" aria-label="${t('typ.inputLabel')}" aria-describedby="typ-text" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" rows="1"></textarea>
        <p class="typ-hint" id="typ-hint">${t('typ.focusHint')}</p>
      </div>
      <p class="typ-next" id="typ-next">${nextKeyHtml(run.text[0], kbOf(ctx))}</p>
      ${keyboardHtml(kbOf(ctx))}
    </div>`;
}
