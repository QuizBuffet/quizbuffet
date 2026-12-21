// Listen's player: walks the shuffled list question by question and part by part
// (questionScript.js), speaking each part, counting down the thinking pause, then moving on
// after a short gap. Pause cancels speech and remembers the part, so Play starts that part
// again (speechSynthesis.pause() is unreliable on Android). Next and previous jump a whole
// question; seek(i) reads from part i of the current question (a tapped transcript row). Play
// keeps the screen on when the setting asks for it; pause and exit let it go. The first part
// read of a question this session counts it as heard (ctx.onHeard).
import { questionScript } from './questionScript.js';
import { LISTEN } from './listenOptions.js';
import { t } from '../../i18n/t.js';

export function createListenPlayer(ctx, view) {
  let qi = 0;
  let si = 0;
  let segs = [];
  let playing = false;
  let finished = false;
  let timer = 0;

  const clear = () => { clearTimeout(timer); clearInterval(timer); timer = 0; };
  const media = () => ctx.media.update(finished ? ctx.name : t('listen.counter', { n: qi + 1, total: ctx.list.length }), ctx.name, playing);

  function load(i) {
    qi = i;
    si = 0;
    finished = false;
    segs = questionScript(ctx.list[qi], qi + 1);
    view.draw(qi, segs);
    media();
  }
  function run() {
    clear();
    if (!playing) return;
    const seg = segs[si];
    if (!seg) {
      timer = setTimeout(() => { if (qi + 1 >= ctx.list.length) finish(); else { load(qi + 1); run(); } }, LISTEN.GAP_MS);
      return;
    }
    if (seg.kind === 'beat') { timer = setTimeout(() => { if (!playing) return; si++; run(); }, seg.ms); return; }
    if (!ctx.heard.has(ctx.list[qi])) { ctx.heard.add(ctx.list[qi]); ctx.onHeard?.(); }
    view.mark(si);
    if (seg.kind === 'gap') {
      let left = ctx.prefs.pause;
      view.count(left);
      timer = setInterval(() => {
        left--;
        if (left > 0) { view.count(left); return; }
        clear();
        si++;
        run();
      }, 1000);
      return;
    }
    ctx.speaker.say(seg.say, ctx.voiceOpts(), () => { if (!playing) return; si++; run(); });
  }
  function halt() { clear(); ctx.speaker.stop(); }
  function pause() {
    playing = false;
    halt();
    ctx.wake.off();
    view.playing(false);
    media();
  }
  function play() {
    if (!ctx.canSpeak) return;
    if (finished) { restart(); return; }
    start();
  }
  function seek(i) {
    if (!ctx.canSpeak || finished || !segs[i]) return;
    halt();
    si = i;
    start();
  }
  function start() {
    playing = true;
    if (ctx.prefs.wake) ctx.wake.on();
    view.playing(true);
    media();
    run();
  }
  function jump(i) {
    halt();
    if (i >= ctx.list.length) { finish(); return; }
    load(Math.max(0, i));
    run();
  }
  function finish() {
    halt();
    playing = false;
    finished = true;
    ctx.wake.off();
    view.playing(false);
    view.done(restart);
    media();
  }
  function restart() {
    for (let i = ctx.list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ctx.list[i], ctx.list[j]] = [ctx.list[j], ctx.list[i]];
    }
    load(0);
    play();
  }

  return {
    load,
    play,
    pause,
    seek,
    toggle: () => (playing ? pause() : play()),
    next: () => { if (!finished) jump(qi + 1); },
    prev: () => jump(finished ? qi : qi - 1),
    stop() { playing = false; halt(); ctx.wake.destroy(); ctx.media.unbind(); },
    get index() { return qi; },
    get playing() { return playing; },
    get finished() { return finished; },
    current: () => ctx.list[qi],
  };
}
