// Wires a run's invisible text box: every character added to it is fed to the run (so phone
// keyboards, dead keys and Enter all work), deletions and autocorrect rewrites are ignored, and
// the box is emptied now and then outside a composition. A dead key's preview (the ^ a Mac shows
// before it becomes an accented letter) is held back and the letter that replaces it is fed in its
// place. The last character ends the run.
import { t } from '../../i18n/t.js';
import { typeChar } from './typeChar.js';
import { paintRun } from './paintRun.js';
import { endRun } from './endRun.js';
import { paintHeat } from './paintHeat.js';

const DEAD = ['^', '\u02c6', '\u00a8', '\u00b4', '`', '\u02dc', '~'];

export function bindRun(ctx, root) {
  const run = ctx.run;
  const el = root.querySelector('#typ-in');
  let prev = '';
  let composing = false;
  let held = -1;
  const cool = setInterval(() => { if (ctx.run !== run || !el.isConnected) clearInterval(cool); else paintHeat(ctx, root); }, 500);
  el.addEventListener('compositionstart', () => { composing = true; });
  el.addEventListener('compositionend', () => { composing = false; });
  el.addEventListener('input', () => {
    const v = el.value;
    let added = v.length > prev.length && v.startsWith(prev) ? v.slice(prev.length) : '';
    if (held >= 0 && v.length === prev.length && v.slice(0, held) === prev.slice(0, held)) added = v.slice(held);
    held = -1;
    if (composing && DEAD.includes(added) && run.text[run.pos] !== added) { held = v.length - 1; added = ''; }
    prev = v;
    if (!composing && v.length > 40) { el.value = ''; prev = ''; }
    if (!added) return;
    if (!run.last) root.querySelector('#typ-hint').textContent = t('typ.paused');
    const now = performance.now();
    for (const ch of added) {
      if (typeChar(run, ch, now) === 'done') { endRun(ctx); return; }
    }
    paintRun(ctx, root);
  });
}
