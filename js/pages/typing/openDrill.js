// Opens an uncounted practice drill on a few keys (the slowest keys of the page just typed) as
// a typing run. The run keeps the keys, so the result screen can offer the drill again.
import { t } from '../../i18n/t.js';
import { kbOf } from './kbOf.js';
import { makeDrill } from './makeDrill.js';
import { newRun } from './newRun.js';
import { renderTyp } from './renderTyp.js';

export function openDrill(ctx, keys) {
  const text = makeDrill(keys || [], kbOf(ctx));
  if (!text) return;
  ctx.run = newRun('drill', text, { title: t('typ.drillRun', { keys: keys.map(k => k.toUpperCase()).join(' ') }), keys: [...keys], back: ctx.slug ? 'book' : 'home' });
  ctx.view = 'run';
  ctx.jump = true;
  renderTyp(ctx);
}
