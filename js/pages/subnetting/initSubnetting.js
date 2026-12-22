// Entry for the static /subnetting/ page (scripts/build-subnetting.mjs): three practice drills
// (Subnetting, Binary and hex, Ports) in #snt-app, every question made in the browser. Session
// scores live in memory; best streaks in qb_subnet_best. See "Subnetting practice" in CLAUDE.md.
import { SNT_DRILLS } from './sntDrills.js';
import { getSubnetBest } from './getSubnetBest.js';
import { renderSnt } from './renderSnt.js';
import { bindSnt } from './bindSnt.js';
import { sendSntEnd } from './sendSntEnd.js';

function initSubnetting() {
  const root = document.getElementById('snt-app');
  if (!root) return;
  const touch = matchMedia('(pointer: coarse)').matches;
  const ctx = {
    drill: 'subnet',
    mode: { subnet: touch ? 'pick' : 'type', binary: touch ? 'pick' : 'type', ports: 'pick' },
    score: {}, best: getSubnetBest(), qs: {}, st: {},
  };
  for (const d of SNT_DRILLS) {
    ctx.score[d.id] = { answered: 0, correct: 0, streak: 0, sentA: 0, sentC: 0 };
    ctx.qs[d.id] = d.make();
    ctx.st[d.id] = { done: false, right: false, picked: null, typed: '', err: false };
  }
  ctx.q = ctx.qs.subnet;
  Object.assign(ctx, ctx.st.subnet);
  root.classList.add('snt-on');
  renderSnt(ctx, root);
  bindSnt(ctx, root);
  addEventListener('pagehide', () => sendSntEnd(ctx));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sendSntEnd(ctx); });
}

initSubnetting();
