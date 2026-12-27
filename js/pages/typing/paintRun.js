// Updates the typing surface after a key: marks the characters just passed (typed, or typed
// after a miss), moves the cursor and flags a miss on it, keeps the cursor's line in view (the
// text scrolls by whole lines, one finished line staying above it), refreshes the three numbers
// (speed, accuracy, wrong keys), the share typed with its progress bar, the "Next key" line and
// the lit keys of the keyboard guide (for the layout in use).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { runStats } from './runStats.js';
import { charKey } from './charKey.js';
import { nextKeyHtml } from './nextKeyHtml.js';
import { kbOf } from './kbOf.js';
import { paintHeat } from './paintHeat.js';

function paintProgress(run, root) {
  const pct = run.text.length ? Math.floor(run.pos / run.text.length * 100) : 0;
  if (pct === run.shownPct) return;
  run.shownPct = pct;
  const label = root.querySelector('#typ-pct');
  const prog = root.querySelector('#typ-prog');
  if (label) label.textContent = t('typ.runTyped', { pct: fmtPct(pct) });
  if (!prog) return;
  prog.setAttribute('aria-valuenow', pct);
  if (prog.firstElementChild) prog.firstElementChild.style.width = `${pct}%`;
}

export function paintRun(ctx, root) {
  const run = ctx.run;
  const spans = run.spans || (run.spans = root.querySelectorAll('.typ-c'));
  for (let i = run.painted || 0; i < run.pos; i++) spans[i].className = `typ-c${spans[i].classList.contains('typ-nl') ? ' typ-nl' : ''} ${run.bad.has(i) ? 'typ-fixed' : 'typ-ok'}`;
  run.painted = run.pos;
  paintProgress(run, root);
  const cur = spans[run.pos];
  if (!cur) return;
  const typed = run.curAt !== undefined && run.curAt !== run.pos;
  run.curAt = run.pos;
  cur.classList.add('typ-cur');
  cur.classList.toggle('typ-miss', run.miss);
  paintHeat(ctx, root, typed);
  const text = root.querySelector('#typ-text');
  const line = parseFloat(getComputedStyle(text).lineHeight) || cur.offsetHeight;
  text.scrollTop = Math.max(0, Math.round(cur.offsetTop / line) - 1) * line;
  const { wpm, acc } = runStats(run);
  root.querySelector('#typ-wpm').textContent = fmtNum(wpm);
  root.querySelector('#typ-acc').textContent = fmtPct(acc);
  root.querySelector('#typ-errs').textContent = fmtNum(run.errors);
  root.querySelector('#typ-next').innerHTML = nextKeyHtml(run.text[run.pos], kbOf(ctx));
  for (const el of root.querySelectorAll('.typ-key-on')) el.classList.remove('typ-key-on');
  const key = charKey(run.text[run.pos], kbOf(ctx));
  if (!key) return;
  const light = k => { const el = root.querySelector(`.typ-key[data-k="${CSS.escape(k)}"]`); if (el) el.classList.add('typ-key-on'); };
  light(key.k);
  if (key.shift) light(key.finger[0] === 'l' ? 'shiftR' : 'shiftL');
  if (key.alt) light('altgr');
  if (key.then) light(key.then);
}
