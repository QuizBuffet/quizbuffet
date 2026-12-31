// Start or Continue: loads the situations and goes on with this browser's lap at the first one it
// has not answered. ctx.run.from is where this sitting began (its score card counts from there).
import { trackEvent } from '../../analytics/trackEvent.js';
import { lapFor } from './lapFor.js';
import { loadScenarios } from './loadScenarios.js';
import { rightIn } from './rightIn.js';
import { saveMn } from './saveMn.js';
import { renderMn } from './renderMn.js';

export function startMn(ctx) {
  loadScenarios().then(list => {
    const byId = new Map(list.map(s => [s.id, s]));
    const lap = lapFor(ctx.store.lap, list);
    const items = lap.ids.map(id => byId.get(id));
    lap.ok = rightIn(items, lap.got);
    ctx.store.lap = lap;
    saveMn(ctx.store);
    ctx.run = { items, got: lap.got, i: lap.got.length, from: lap.got.length };
    ctx.view = 'run';
    trackEvent('manners_start', {});
    renderMn(ctx);
  }, () => { ctx.view = 'err'; renderMn(ctx); });
}
