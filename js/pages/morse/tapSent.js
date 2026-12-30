// Tap it: adds a dot or dash to what has been sent (at most 7 signals, the longest code), or takes
// the last one off (del), and redraws only that line and Check, so a held key is not redrawn.
import { codeHtml } from './codeHtml.js';
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function tapSent(ctx, sig) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.answered || run.qs[run.i].kind !== 'tap') return;
  run.sent = sig === 'del' ? run.sent.slice(0, -1) : sig === 'clear' ? '' : (run.sent + sig).slice(0, 7);
  const box = ctx.root.querySelector('#mc-sent');
  if (box) box.innerHTML = `<span class="mm-lab">${esc(t('mc.sent'))}</span> ${codeHtml(run.sent)}`;
  const send = ctx.root.querySelector('[data-act="send"]');
  if (send) send.disabled = !run.sent;
}
