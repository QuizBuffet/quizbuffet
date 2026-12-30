// A tap on the map in a find round: a shape the game asks about (any state, or any of the 195
// countries) is the answer, right or wrong; a tap on the sea does nothing, and a tap on a shape the
// game never asks about (a dependency or disputed area, or DC) only says so and is not counted.
import { t } from '../../i18n/t.js';
import { renderMp } from './renderMp.js';

function note(ctx, key) {
  const el = ctx.root.querySelector('#mp-note');
  if (el) el.textContent = t(key);
}

export function answerFind(ctx, id) {
  const run = ctx.run;
  if (!run || run.mode === 'name' || run.got[run.i] != null || !id) return;
  const known = run.mode === 'us' ? id.length === 2 && id !== 'DC' : Boolean(ctx.data.world.countries[id]);
  if (!known) { note(ctx, run.mode === 'us' ? 'mp.notState' : 'mp.notCountry'); return; }
  run.got[run.i] = id;
  if (id === run.qs[run.i].id) run.right += 1;
  renderMp(ctx);
}
