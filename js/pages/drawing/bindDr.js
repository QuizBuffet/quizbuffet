// The one set of listeners for #dr-app: every button (data-act), Escape to leave full screen,
// and a resize, which lays the paper out again (the drawing is kept).
import { DR } from '../../data/drawing.js';
import { nextItem } from './nextItem.js';
import { startTrace } from './startTrace.js';
import { startEx } from './startEx.js';
import { checkTrace } from './checkTrace.js';
import { checkEx } from './checkEx.js';
import { layoutStage } from './layoutStage.js';
import { renderDr } from './renderDr.js';
import { saveDr } from './saveDr.js';

function goHome(ctx) {
  ctx.view = 'home'; ctx.cur = null; ctx.result = null; ctx.ink = [];
  renderDr(ctx);
}

function localDay() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function bindDr(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    const cur = ctx.cur;
    if (act === 'start') { const nx = nextItem(ctx.store); startTrace(ctx, nx.li, nx.ii); }
    else if (act === 'lesson') startTrace(ctx, Number(b.dataset.li), 0);
    else if (act === 'ex') startEx(ctx, b.dataset.ex);
    else if (act === 'watch' || act === 'clear') { if (act === 'clear') ctx.ink = []; ctx.empty = false; layoutStage(ctx); }
    else if (act === 'check') { if (cur.kind === 'trace') checkTrace(ctx); else checkEx(ctx); }
    else if (act === 'again') { ctx.ink = []; ctx.result = null; ctx.empty = false; renderDr(ctx); }
    else if (act === 'next') {
      if (cur.ii + 1 < DR.LESSONS[cur.li].items.length) startTrace(ctx, cur.li, cur.ii + 1);
      else { ctx.view = 'lessonDone'; ctx.result = null; renderDr(ctx, 'next'); }
    }
    else if (act === 'variant') startEx(ctx, cur.ex, cur.v + 1);
    else if (act === 'drew') { ctx.store.p[cur.ex] = localDay(); saveDr(ctx.store); renderDr(ctx, 'none'); }
    else if (act === 'home') goHome(ctx);
  });
  root.ownerDocument.addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.classList.contains('dr-full') && !e.target.closest?.('.rq')) goHome(ctx);
  });
  let raf = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { if (root.classList.contains('dr-full')) layoutStage(ctx); });
  });
}
