// A new round: loads the situations, draws MN.ROUND of them, sends the start event and shows the first.
import { MN } from '../../data/manners.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { loadScenarios } from './loadScenarios.js';
import { pickRound } from './pickRound.js';
import { renderMn } from './renderMn.js';

export function startMn(ctx) {
  loadScenarios().then(list => {
    const byId = new Map(list.map(s => [s.id, s]));
    ctx.run = { items: pickRound(list, MN.ROUND).map(id => byId.get(id)), i: 0, got: [] };
    ctx.view = 'run';
    trackEvent('manners_start', {});
    renderMn(ctx);
  }, () => { ctx.view = 'err'; renderMn(ctx); });
}
