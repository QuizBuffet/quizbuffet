// Opens a lesson to learn, full screen.
import { renderSh } from './renderSh.js';

export function openLearn(ctx, unitId) {
  ctx.unit = unitId; ctx.run = null; ctx.view = 'learn';
  renderSh(ctx);
}
