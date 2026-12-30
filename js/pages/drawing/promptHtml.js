// Ruskin's exercises VI (a bare tree) and VIII (a round stone): things to go and draw on paper,
// with no score. Steps in our own words, materials in today's terms, and "I drew it".
import { t } from '../../i18n/t.js';
import { DR } from '../../data/drawing.js';
import { esc } from '../mentalMath/esc.js';

export function promptHtml(ctx) {
  const ex = DR.EXERCISES.find(e => e.id === ctx.cur.ex);
  const done = ctx.store.p[ex.id];
  return `
    <div class="dr-prompt">
      <p class="mm-kick">${esc(t('dr.exNum', { n: ex.n }))} <span>${esc(t('dr.goDraw'))}</span></p>
      <h2 class="dr-h">${esc(t(`dr.ex.${ex.id}`))}</h2>
      <p class="dr-made">${esc(t(`dr.p.${ex.id}.lead`))}</p>
      <ol class="dr-steps">${[1, 2, 3, 4].map(i => `<li>${esc(t(`dr.p.${ex.id}.${i}`))}</li>`).join('')}</ol>
      <p class="mm-lab">${esc(t('dr.materials'))}</p>
      <ul class="dr-mats">${['pencil', 'paper', 'eraser', 'pen'].map(m => `<li>${esc(t(`dr.mat.${m}`))}</li>`).join('')}</ul>
      <div class="mm-row">${done ? `<p class="dr-drawn">${esc(t('dr.drawn'))}</p>` : `<button type="button" class="mm-btn mm-btn-gold" data-act="drew">${esc(t('dr.markDone'))}</button>`}<button type="button" class="mm-btn" data-act="home">${esc(t('dr.back'))}</button></div>
    </div>`;
}
