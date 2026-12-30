// A cursive item in play: what it is made of (the Key's analysis) and how tall, the paper with
// the guide (filled in by layoutStage.js), the result once checked, and the buttons, which sit at
// the bottom of the screen. Watch again and Clear before Check; Try again and Next after.
import { t } from '../../i18n/t.js';
import { DR } from '../../data/drawing.js';
import { GLYPHS } from '../../data/spencerGlyphs.js';
import { esc } from '../mentalMath/esc.js';
import { lessonName } from './lessonName.js';
import { itemName } from './itemName.js';
import { heightText } from './heightText.js';
import { traceResultHtml } from './traceResultHtml.js';

export function traceHtml(ctx) {
  const { li, ii, id } = ctx.cur;
  const ls = DR.LESSONS[li];
  const made = GLYPHS[id].a.map(n => t(`dr.principle.${n}`)).join(', ');
  const btns = ctx.result
    ? `<button type="button" class="mm-btn" data-act="again">${esc(t('dr.again'))}</button><button type="button" class="mm-btn mm-btn-gold" data-act="next" id="dr-next">${esc(t('dr.next'))}</button>`
    : `<button type="button" class="mm-btn" data-act="watch">${esc(t('dr.watch'))}</button><button type="button" class="mm-btn" data-act="clear">${esc(t('dr.clear'))}</button><button type="button" class="mm-btn mm-btn-gold" data-act="check">${esc(t('dr.check'))}</button>`;
  return `
    <div class="dr-play">
      <div class="dr-head">
        <p class="mm-kick">${esc(lessonName(li))} <span>${esc(t('dr.nOf', { n: ii + 1, total: ls.items.length }))}</span></p>
        <h2 class="dr-h" tabindex="-1">${esc(itemName(id))}</h2>
        <p class="dr-made">${esc(t('dr.made', { list: made }))} · ${esc(heightText(id))}</p>
      </div>
      <div class="dr-stage"><div class="dr-paper" data-kind="trace"><canvas></canvas><canvas class="dr-live" aria-label="${esc(t('dr.padLabel'))}"></canvas></div></div>
      <div class="dr-res" aria-live="polite">${ctx.result ? traceResultHtml(ctx) : `<p class="dr-how">${esc(t(ctx.empty ? 'dr.empty' : 'dr.how'))}</p>`}</div>
      <div class="dr-ctl">${btns}</div>
    </div>`;
}
