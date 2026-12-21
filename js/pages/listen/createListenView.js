// Draws Listen's changing parts: the question counter in the top bar, the domain chip, the
// transcript rows, the row being read (orange pill, bracket, aria-current, scrolled into view
// inside the transcript), "Now reading" or "Up next" with the part's name, the question's
// progress bar, the thinking countdown, ON AIR or OFF AIR with the play or pause button, the
// answer and why revealed once read, Knew it and Didn't know pressed states, today's counts,
// and the end-of-set screen.
import { transcriptHtml } from './transcriptHtml.js';
import { listenPartName } from './listenPartName.js';
import { LISTEN_ICONS } from './listenIcons.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { t } from '../../i18n/t.js';

export function createListenView(main, ctx) {
  const $ = s => main.querySelector(s);
  const rows = $('#lsn-rows');
  const script = $('#lsn-script');
  const play = $('#lsn-play');
  const knew = $('#lsn-knew');
  const dk = $('#lsn-dk');
  const fill = $('#lsn-bar-fill');
  const bar = $('#lsn-bar');
  let segs = [];
  let parts = [];
  let gapAt = -1;
  let cur = 0;
  let on = false;

  function label() {
    const part = listenPartName(segs[cur]);
    $('#lsn-part-l').textContent = part ? t(on ? 'listen.nowReading' : 'listen.upNext', { part }) : '';
    $('#lsn-part-s').textContent = part;
  }
  function progress(si) {
    const pos = parts.indexOf(si);
    const pct = pos < 0 ? 0 : Math.round(((pos + 1) / parts.length) * 100);
    fill.style.width = `${pct}%`;
    bar.setAttribute('aria-valuenow', String(pct));
  }
  function reveal() {
    rows.querySelectorAll('.lsn-later').forEach(b => {
      b.disabled = false;
      b.querySelector('.lsn-wait').hidden = true;
      b.querySelector('.lsn-real').hidden = false;
    });
    const right = rows.querySelector(`.lsn-opt[data-id="${CSS.escape(String(ctx.list[ctx.qi()].correct))}"]`);
    right?.classList.add('lsn-right');
    if (right) right.querySelector('.lsn-ok').hidden = false;
  }
  function draw(qi, list) {
    segs = list;
    parts = segs.map((s, i) => (s.kind === 'beat' ? -1 : i)).filter(i => i >= 0);
    gapAt = segs.findIndex(s => s.kind === 'gap');
    cur = 0;
    const q = ctx.list[qi];
    ctx.setCount(t('listen.counter', { n: fmtNum(qi + 1), total: fmtNum(ctx.list.length) }));
    const dom = $('#lsn-dom');
    dom.textContent = q.name || '';
    dom.hidden = !q.name;
    rows.innerHTML = transcriptHtml(q, segs, ctx.prefs.pause);
    script.scrollTop = 0;
    decided(ctx.decided.get(q) || '');
    for (const b of [$('#lsn-prev'), $('#lsn-next')]) b.disabled = false;
    label();
    progress(-1);
  }
  function mark(si) {
    cur = si;
    rows.querySelectorAll('.lsn-now').forEach(el => { el.classList.remove('lsn-now'); el.removeAttribute('aria-current'); });
    if (gapAt >= 0 && si > gapAt) reveal();
    if (si !== gapAt) resetGap();
    label();
    progress(si);
    const el = rows.querySelector(`[data-seg="${si}"]`);
    if (!el) return;
    el.classList.add('lsn-now');
    el.setAttribute('aria-current', 'true');
    requestAnimationFrame(() => { if (el.isConnected) el.scrollIntoView({ block: 'nearest' }); });
  }
  function count(sec) {
    const el = rows.querySelector('.lsn-gap-txt');
    if (el) el.textContent = t('listen.thinking', { count: sec });
  }
  function resetGap() {
    const el = rows.querySelector('.lsn-gap-txt');
    if (el) el.textContent = t('listen.thinkRow', { count: ctx.prefs.pause });
  }
  function playing(state) {
    on = state;
    play.innerHTML = state ? LISTEN_ICONS.pause : LISTEN_ICONS.play;
    play.setAttribute('aria-label', t(state ? 'listen.pause' : 'listen.play'));
    play.classList.toggle('lsn-on', state);
    const air = $('#lsn-air');
    air.textContent = t(state ? 'listen.onAir' : 'listen.offAir');
    air.classList.toggle('lsn-air-on', state);
    label();
  }
  function decided(kind) {
    knew.setAttribute('aria-pressed', String(kind === 'knew'));
    dk.setAttribute('aria-pressed', String(kind === 'dk'));
    knew.innerHTML = kind === 'knew' ? `${LISTEN_ICONS.check}${t('listen.knewDone')}` : t('listen.knewIt');
    dk.innerHTML = kind === 'dk' ? `${LISTEN_ICONS.check}${t('listen.dontKnowDone')}` : t('listen.dontKnow');
    knew.disabled = kind === 'dk';
    dk.disabled = kind === 'knew';
  }
  function stats(s) {
    $('#lsn-st-n').textContent = fmtNum(s.n);
    $('#lsn-st-k').textContent = fmtNum(s.k);
    $('#lsn-st-f').textContent = fmtNum(s.f);
  }
  function done(again) {
    ctx.setCount('');
    cur = -1;
    label();
    fill.style.width = '100%';
    $('#lsn-dom').hidden = true;
    rows.innerHTML = `<p class="lsn-done">${t('listen.done', { count: ctx.heard.size })}</p>
      <button type="button" class="lsn-again" id="lsn-again">${t('listen.again')}</button>`;
    rows.querySelector('#lsn-again').addEventListener('click', again);
    for (const b of [$('#lsn-next'), knew, dk]) b.disabled = true;
  }
  return { draw, mark, count, resetGap, playing, decided, stats, done };
}
