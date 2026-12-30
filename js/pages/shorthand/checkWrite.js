// Check on the write-it pad: an empty pad only gets a hint (nothing counted); a drawing is judged
// (judgeStroke) and recorded. skip = Show me the answer, recorded as missed.
import { t } from '../../i18n/t.js';
import { itemInfo } from './itemInfo.js';
import { judgeStroke } from './judgeStroke.js';
import { recordAnswer } from './recordAnswer.js';

export function checkWrite(ctx, skip = false) {
  const q = ctx.run.qs[ctx.run.i];
  if (skip) { recordAnswer(ctx, { ok: false, why: 'skip' }); return; }
  if (!ctx.pad.pts.length) {
    const hint = ctx.root.querySelector('.sh-padhint');
    if (hint) hint.textContent = t('sh.fb.empty');
    return;
  }
  const why = judgeStroke(ctx.pad.pts, ctx.pad.u, itemInfo(q.item).form);
  recordAnswer(ctx, { ok: why === 'ok', why });
}
