// A challenge round (endless Start and the 1-minute challenge) drawn as a game (owner build notes
// 2026-12-30): the top bar, the level bar, three raised counters, the question in a gold-framed
// card with the answer in a big slot, the number pad with one gold Check/Next key, Skip, I'm done
// (endless) and Stop and go back. From 900px wide the pad and its buttons sit in a right column.
// Same rules and scoring as before: only the look and the controls changed.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';
import { gameBarHtml } from './gameBarHtml.js';
import { levelBarHtml } from './levelBarHtml.js';
import { gameTilesHtml } from './gameTilesHtml.js';
import { gamePadHtml } from './gamePadHtml.js';
import { gameAfterHtml } from './gameAfterHtml.js';
import { confettiHtml } from './confettiHtml.js';
import { heatStyle } from './heatStyle.js';
import { fmtSecs } from './fmtSecs.js';
import { levelName } from './levelName.js';

function slotHtml(run) {
  const l = run.last;
  if (!l) {
    return `<label class="mm-sr" for="mm-in">${esc(t('mm.answer'))}</label>
            <input id="mm-in" class="mg-slot" type="text" inputmode="numeric" pattern="-?[0-9,]*" maxlength="8" enterkeyhint="go" placeholder="?" aria-describedby="mm-after">`;
  }
  const got = l.skip || l.got == null ? '?' : fmtNum(l.got);
  const shown = l.ok || l.skip ? esc(got) : `<s>${esc(got)}</s>`;
  return `<p class="mg-slot mg-filled"><span class="mm-sr">${esc(t('mm.answer'))}:</span> ${shown}</p>`;
}

export function gameHtml(run) {
  const l = run.last;
  const n = run.right + run.wrong + (l ? 0 : 1);
  const state = l ? (l.ok ? ' mg-ok' : ' mg-miss') : '';
  return `
      <div class="mg${run.endless ? ' mg-endless' : ''}"${heatStyle(run.combo)}>
        ${gameBarHtml(run.lv)}
        <div class="mg-main">
          ${levelBarHtml(run)}
          ${gameTilesHtml(run)}
          <div class="mg-card${state}">
            ${l?.ok ? confettiHtml() : ''}
            <p class="mg-secs" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" focusable="false"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 13V9M9 2h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><b id="mg-secs">${fmtSecs(l ? (l.secs || 0) : (Date.now() - (run.cur.t0 || Date.now())) / 1000)}</b> s</p>
            <p class="mg-kick">${esc(t('mm.g.qn', { n: fmtNum(n) }))}${run.endless ? ` <span class="mg-topic">${esc(levelName(run.cur.lv, run.bonus))}</span>` : ''}</p>
            <p class="mg-q" id="mm-q">${esc(run.cur.q)}</p>
            <form class="mg-form" data-form="answer" autocomplete="off">${slotHtml(run)}</form>
            <div class="mg-after" id="mm-after" aria-live="polite">${l ? gameAfterHtml(run) : `<p class="mg-tip">${esc(n > 1 ? t('mm.g.fast', { a: MM.SPEED[0][0], x: MM.SPEED[0][1], b: MM.SPEED[1][0], y: fmtNum(MM.SPEED[1][1]) }) : t('mm.g.tap'))}</p><p class="mg-pays">${esc(t('mm.g.pays', { at: MM.COMBO_AT, at2: MM.COMBO_AT * 2 }))}</p>`}</div>
          </div>
        </div>
        <div class="mg-side">
          ${gamePadHtml(!!l, !!run.endless)}
          <div class="mg-acts">
            <button type="button" class="mg-btn" data-act="skip"${l ? ' disabled' : ''}>${esc(t('mm.skip'))}</button>
            ${run.endless ? `<button type="button" class="mg-btn mg-btn-done" data-act="done">${esc(t('mm.done'))}</button>` : ''}
          </div>
          <button type="button" class="mg-stop" data-act="home">${esc(t('mm.quit'))}</button>
        </div>
      </div>`;
}
