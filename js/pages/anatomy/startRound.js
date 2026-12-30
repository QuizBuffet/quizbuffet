// A new round on one drawing: every marked part once, in a random order (Name it also fixes the
// four choices of each question now, so a reload shows the same ones), then the start event.
import { trackEvent } from '../../analytics/trackEvent.js';
import { plateOf } from './plateOf.js';
import { shuffle } from './shuffle.js';
import { choicesFor } from './choicesFor.js';
import { renderAn } from './renderAn.js';

export function startRound(ctx, plateId, mode = ctx.mode) {
  const plate = plateOf(plateId);
  const order = shuffle(Object.keys(plate.spots));
  ctx.run = { plate: plate.id, mode, order, qi: 0, right: 0, last: null, log: [],
    choices: mode === 'name' ? order.map(id => choicesFor(plate, id)) : null };
  ctx.view = 'run';
  trackEvent('anatomy_start', { plate: plate.id, mode });
  renderAn(ctx);
}
