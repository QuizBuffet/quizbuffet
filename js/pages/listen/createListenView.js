// Draws Listen's changing parts: the question counter in the top bar, the transcript, the
// highlight on the part being read (scrolled into view after the frame refits), the thinking countdown, the play or
// pause button, Didn't know's pressed state, and the end-of-set screen.
import { transcriptHtml } from './transcriptHtml.js';
import { LISTEN_ICONS } from './listenIcons.js';
import { t } from '../../i18n/t.js';

export function createListenView(main, ctx) {
  const script = main.querySelector('#lsn-script');
  const counter = main.querySelector('.lsn-count');
  const play = main.querySelector('#lsn-play');
  const dk = main.querySelector('#lsn-dk');
  let segs = [];
  let gapAt = -1;

  function draw(qi, list) {
    segs = list;
    gapAt = segs.findIndex(s => s.kind === 'gap');
    counter.textContent = t('listen.counter', { n: qi + 1, total: ctx.list.length });
    script.innerHTML = transcriptHtml(ctx.list[qi], segs);
    script.scrollTop = 0;
    known(ctx.known.has(ctx.list[qi]));
    for (const b of [main.querySelector('#lsn-prev'), main.querySelector('#lsn-next'), dk]) b.disabled = false;
  }
  function mark(si) {
    script.querySelectorAll('.lsn-now').forEach(el => { el.classList.remove('lsn-now'); el.removeAttribute('aria-current'); });
    if (gapAt >= 0 && si >= gapAt) script.querySelector('.lsn-gap').hidden = false;
    if (gapAt >= 0 && si > gapAt) {
      script.querySelector('.lsn-reveal').hidden = false;
      script.querySelector('.lsn-gap').hidden = true;
      script.querySelector(`.lsn-opt[data-id="${CSS.escape(String(ctx.list[ctx.qi()].correct))}"]`)?.classList.add('lsn-right');
    }
    const el = script.querySelector(`[data-seg="${si}"]`);
    if (!el) return;
    el.classList.add('lsn-now');
    el.setAttribute('aria-current', 'true');
    // The game frame refits (fitGameScreen.js) in the next animation frame, which can reset the
    // transcript's own scroll box, so the part being read is scrolled into view after that.
    requestAnimationFrame(() => requestAnimationFrame(() => { if (el.isConnected) el.scrollIntoView({ block: 'nearest' }); }));
  }
  function count(sec) {
    const el = script.querySelector('.lsn-gap');
    if (el) el.textContent = t('listen.thinking', { count: sec });
  }
  function playing(on) {
    play.innerHTML = on ? LISTEN_ICONS.pause : LISTEN_ICONS.play;
    play.setAttribute('aria-label', t(on ? 'listen.pause' : 'listen.play'));
    play.classList.toggle('lsn-on', on);
  }
  function known(on) {
    dk.setAttribute('aria-pressed', String(on));
    dk.textContent = t(on ? 'listen.dontKnowDone' : 'listen.dontKnow');
  }
  function done(again) {
    counter.textContent = '';
    script.innerHTML = `<p class="lsn-done">${t('listen.done', { count: ctx.heard.size })}</p>
      <button type="button" class="lsn-again" id="lsn-again">${t('listen.again')}</button>`;
    script.querySelector('#lsn-again').addEventListener('click', again);
    for (const b of [main.querySelector('#lsn-next'), dk]) b.disabled = true;
  }
  return { draw, mark, count, playing, known, done };
}
