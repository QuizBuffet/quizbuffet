// Once a second (and on every redraw): the clock (m:ss on the current term, frozen while the
// solved or skipped panel shows) and the fuse, "worth now" with its bar (worth after hints
// over START; the number also counts the 3-in-a-row double).
import { SCRAMBLE } from '../../../data/scramble.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { scrSeconds } from './scrSeconds.js';
import { scrPoints } from './scrPoints.js';

export function tickScrClock(ctx) {
  const s = ctx.s;
  const cur = s?.cur;
  if (!cur || s.status !== 'play') return;
  const sec = scrSeconds(cur);
  const whole = Math.floor(sec);
  const text = `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
  ctx.infoEl?.querySelectorAll('.scr-clock').forEach(el => { el.textContent = text; });
  const root = ctx.root;
  const bar = root?.querySelector('.scr-fuse-in');
  if (!bar) return;
  const p = cur.state === 'solved' ? cur.pts : scrPoints(sec, cur.hints, cur.state === 'play' ? s.streak : 0);
  bar.style.width = `${cur.state === 'skipped' ? 0 : Math.round((Math.max(0, p.worth - p.hint) / SCRAMBLE.START) * 100)}%`;
  const w = root.querySelector('.scr-worth');
  if (w) w.textContent = t('scr.ptsShort', { n: fmtNum(cur.state === 'skipped' ? 0 : p.total) });
}
