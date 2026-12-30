// Sizes the paper to the room the screen leaves for it (a square for Ruskin's exercises), puts
// the guide or the exercise marks under it, binds drawing, and after Check lays the model over
// the ink. Called after every draw of a play view and on resize.
import { DR } from '../../data/drawing.js';
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { glyphFit } from './glyphFit.js';
import { guideSvg } from './guideSvg.js';
import { exFrameSvg } from './exFrameSvg.js';
import { exInfo } from './exInfo.js';
import { itemName } from './itemName.js';
import { bindPad } from './bindPad.js';
import { drawExTop } from './drawExTop.js';
import { remapInk } from './remapInk.js';

export function layoutStage(ctx) {
  const paper = ctx.root.querySelector('.dr-paper');
  if (!paper) return;
  for (const s of paper.querySelectorAll('svg')) s.remove();
  const kind = paper.dataset.kind;
  paper.style.width = '0px'; paper.style.height = '0px';
  const r = paper.parentElement.getBoundingClientRect();
  let w = Math.max(160, Math.floor(r.width)); let h = Math.max(160, Math.floor(r.height));
  if (kind !== 'trace') { w = Math.min(w, h, 620); h = w; } else { w = Math.min(w, 960); h = Math.min(h, 620); }
  paper.style.width = `${w}px`; paper.style.height = `${h}px`;
  let pen;
  if (kind === 'trace') {
    const { scale } = glyphFit(ctx.cur.id, w, h);
    paper.insertAdjacentHTML('afterbegin', guideSvg(ctx.cur.id, w, h, { label: esc(t('dr.guideLabel', { name: itemName(ctx.cur.id) })) }));
    if (ctx.result) paper.insertAdjacentHTML('beforeend', guideSvg(ctx.cur.id, w, h, { top: true }));
    pen = { width: Math.max(4, scale * 0.075), alpha: 1 };
    if (ctx.geo && ctx.geo.id === ctx.cur.id) ctx.ink = remapInk(ctx.ink, ctx.cur.id, ctx.geo, { w, h });
  } else {
    paper.insertAdjacentHTML('afterbegin', exFrameSvg(kind, w));
    pen = { width: Math.max(1.2, DR.PEN[kind] * w), alpha: DR.INK[kind] };
  }
  ctx.geo = { w, h, id: ctx.cur.id };
  bindPad(ctx, paper, pen);
  if (ctx.result && kind !== 'trace') {
    const { variant } = exInfo(ctx.cur);
    drawExTop(paper.querySelector('.dr-live').getContext('2d'), kind, variant, ctx.ink, w);
  }
}
