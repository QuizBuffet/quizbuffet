// A new round of a mode: loads the map data it needs, picks the questions, sends maps_start and
// shows the first question.
import { trackEvent } from '../../analytics/trackEvent.js';
import { loadMaps } from './loadMaps.js';
import { pickRound } from './pickRound.js';
import { mapOf } from './mapOf.js';
import { renderMp } from './renderMp.js';

export function startRound(ctx, mode) {
  const name = mode === 'us' ? 'us' : 'world';
  loadMaps(name).then(data => {
    ctx.data[name] = data;
    const qs = pickRound(mode, ctx.data);
    ctx.run = { mode, qs, i: 0, got: qs.map(() => null), right: 0, map: mapOf(mode, ctx.data, qs[0].id), view: null };
    ctx.view = 'run';
    trackEvent('maps_start', { mode });
    renderMp(ctx);
  }, () => { ctx.view = 'err'; renderMp(ctx); });
}
