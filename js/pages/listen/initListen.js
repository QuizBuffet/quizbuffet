// Listen mode (?mode=listen on a quiz URL, see "Listen mode" in CLAUDE.md): the phone reads a
// shuffled session of the test's questions aloud, each with its four choices, a pause to think,
// then the right answer and why. One domain, or on /<cert>/mix/ every domain of the cert.
// Web Speech API only (no server, nothing recorded); never writes practice progress. Plays in
// the full-screen game frame with the "terrace session" look (fixed colours, listenCss.js);
// Exit, Escape and Back stop speech and return to the test page.
import { setMeta } from '../../components/meta/setMeta.js';
import { setJsonLd } from '../../components/meta/setJsonLd.js';
import { loadDomain } from '../../loader/loadDomain.js';
import { loadAllDomains } from '../../loader/loadAllDomains.js';
import { openGameScreen } from '../../components/gameScreen/openGameScreen.js';
import { certLocale } from '../../i18n/certLocale.js';
import { t } from '../../i18n/t.js';
import { listenCss } from './listenCss.js';
import { listenViewHtml } from './listenViewHtml.js';
import { listenSheetHtml } from './listenSheetHtml.js';
import { bindListenSheet } from './bindListenSheet.js';
import { listenStatusText } from './listenStatusText.js';
import { listenMinutes } from './listenMinutes.js';
import { voiceOptionsHtml } from './voiceOptionsHtml.js';
import { LISTEN_ICONS } from './listenIcons.js';
import { listenNoteText } from './listenNoteText.js';
import { getListenPrefs } from './getListenPrefs.js';
import { voicesFor } from './voicesFor.js';
import { pickVoice } from './pickVoice.js';
import { createSpeaker } from './createSpeaker.js';
import { createWakeLock } from './createWakeLock.js';
import { bindMediaSession } from './bindMediaSession.js';
import { createListenView } from './createListenView.js';
import { createListenPlayer } from './createListenPlayer.js';
import { renderListenSettings } from './renderListenSettings.js';
import { bindListenKeys } from './bindListenKeys.js';
import { sendListenEnd } from './sendListenEnd.js';
import { markDidntKnow } from './markDidntKnow.js';
import { markKnewIt } from './markKnewIt.js';
import { getListenDay } from './getListenDay.js';
import { bumpListenDay } from './bumpListenDay.js';
import { fmtNum } from '../../i18n/fmtNum.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function initListen(certMeta, domainSlug) {
  const isMix = domainSlug === '__mix__';
  const domainMeta = isMix ? null : certMeta.domains.find(d => d.slug === domainSlug);
  const scope = `${certMeta.slug}--${domainSlug}`;
  const name = domainMeta ? t('sd.scopeName', { cert: certMeta.name, domain: domainMeta.name }) : certMeta.name;
  const backLink = domainMeta ? `/${certMeta.slug}/${domainSlug}/` : `/${certMeta.slug}/`;
  const home = 'https://quizbuffet.com';

  setMeta(t('listen.title', { name }), t('listen.metaDesc', { name }));
  setJsonLd({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('common.home'), item: `${home}/` },
      { '@type': 'ListItem', position: 2, name: certMeta.name, item: `${home}/${certMeta.slug}/` },
      ...(domainMeta ? [{ '@type': 'ListItem', position: 3, name: domainMeta.name, item: `${home}${backLink}` }] : []),
    ],
  });

  const synth = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window ? window.speechSynthesis : null;
  const ctx = {
    cert: certMeta.slug, domain: isMix ? 'mix' : domainSlug, name, list: [],
    lang: certMeta.lang || 'en', country: certMeta.country || '', locale: certLocale(certMeta),
    prefs: getListenPrefs(), heard: new Set(), decided: new Map(),
    canSpeak: !!synth, voices: [], voice: null, voicesKnown: false, ended: false,
    speaker: synth ? createSpeaker() : { say() {}, stop() {} },
    wake: createWakeLock(),
  };
  ctx.voiceOpts = () => ({ lang: ctx.voice?.lang || ctx.locale, voice: ctx.voice, rate: ctx.prefs.rate });

  listenCss();
  const main = document.querySelector('#app main');
  main.innerHTML = listenViewHtml(certMeta.name) + listenSheetHtml();
  let player = null;
  let view = null;
  let unkeys = () => {};
  let stopped = false;
  const stopAll = () => {
    if (stopped) return;
    stopped = true;
    player?.stop();
    if (!player) { ctx.speaker.stop(); ctx.wake.destroy(); }
    unkeys();
    synth?.removeEventListener?.('voiceschanged', refreshVoices);
    removeEventListener('pagehide', onHide);
    sendListenEnd(ctx);
  };
  const onHide = () => sendListenEnd(ctx);
  addEventListener('pagehide', onHide);

  const gs = openGameScreen(main, {
    backLink, shrink: '',
    onExit: stopAll,
    onClose: () => { main.classList.remove('lsn-room'); main.querySelector('#lsn-sheet')?.close(); stopAll(); },
    stepOf: () => (player ? player.index : -1),
  });
  // Top bar: "QuizBuffet / Listen · <name>" and the counter on wide screens; "Listen" over the
  // counter on phones (the Exit X on the left); the Settings gear on the right.
  main.classList.add('lsn-room');
  gs.box.classList.add('lsn-box');
  gs.info.innerHTML = `<span class="lsn-brand"><span class="lsn-logo">QuizBuffet</span><span class="lsn-slash" aria-hidden="true">/</span><span class="lsn-bname">${esc(t('listen.bar', { name: certMeta.name }))}</span></span>
    <span class="lsn-ptitle"><span class="lsn-pname">${t('mode.listen')}</span><span class="lsn-count"></span></span>
    <button type="button" class="lsn-gear" id="lsn-gear" aria-haspopup="dialog">${LISTEN_ICONS.gear}<span>${t('listen.settings')}</span></button>`;
  const countEl = gs.info.querySelector('.lsn-count');
  ctx.setCount = s => { countEl.textContent = s; };
  const $ = s => main.querySelector(s);
  bindListenSheet($('#lsn-sheet'), $('#lsn-gear'));
  const note = $('#lsn-note');
  // data-tip marks the plain tip (a text compare breaks once a browser translates the page).
  const showNote = () => { const s = listenNoteText(ctx); note.textContent = s; note.dataset.tip = s === t('listen.tip') ? '1' : ''; };
  const showStatus = () => {
    $('#lsn-status').textContent = listenStatusText(ctx);
    const n = ctx.list.length;
    $('#lsn-countline').textContent = n ? `${t('listen.questions', { count: n, n: fmtNum(n) })} · ${t('listen.perTwenty', { count: listenMinutes(ctx.list, ctx.prefs) })}` : '';
    view?.resetGap();
  };

  ctx.media = bindMediaSession({
    play: () => player?.play(), pause: () => player?.pause(), stop: () => player?.pause(),
    nexttrack: () => player?.next(), previoustrack: () => player?.prev(),
  });
  const pickNow = () => {
    const all = synth ? synth.getVoices() : [];
    if (all.length) ctx.voicesKnown = true;
    ctx.voices = voicesFor(all, ctx.lang, ctx.country);
    ctx.voice = pickVoice(all, ctx.lang, ctx.country, ctx.prefs.voices[ctx.lang]);
  };
  renderListenSettings($('#lsn-set-body'), ctx, { onChange: showStatus, onVoice: pickNow });
  function refreshVoices() {
    pickNow();
    const sel = $('#lsn-voice');
    sel.innerHTML = voiceOptionsHtml(ctx);
    sel.disabled = !ctx.voices.length;
    showNote();
    showStatus();
  }
  synth?.addEventListener?.('voiceschanged', refreshVoices);
  refreshVoices();
  setTimeout(() => { if (stopped) return; ctx.voicesKnown = true; refreshVoices(); }, 2500);

  const pool = isMix ? await loadAllDomains(certMeta)
    : (await loadDomain(certMeta.slug, domainSlug, certMeta)).map(q => ({ ...q, _storageKey: scope }));
  if (stopped) return;
  if (!pool.length) {
    $('#lsn-rows').innerHTML = `<p>${t('quiz.noQuestions')} <a href="${backLink}">${t('common.back')}</a></p>`;
    return;
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  ctx.list = pool;
  view = createListenView(main, ctx);
  view.stats(getListenDay());
  ctx.onHeard = () => view.stats(bumpListenDay('n'));
  player = createListenPlayer(ctx, view);
  ctx.player = player;
  ctx.qi = () => player.index;
  player.load(0);
  view.playing(false);
  showStatus();

  const playBtn = $('#lsn-play');
  playBtn.disabled = !ctx.canSpeak;
  const hideTip = () => { if (note.dataset.tip === '1') note.hidden = true; };
  playBtn.addEventListener('click', () => { hideTip(); player.toggle(); });
  $('#lsn-next').addEventListener('click', () => player.next());
  $('#lsn-prev').addEventListener('click', () => player.prev());
  $('#lsn-rows').addEventListener('click', e => {
    const row = e.target.closest('.lsn-row');
    if (!row || row.disabled || player.finished) return;
    hideTip();
    player.seek(Number(row.dataset.seg));
  });
  // Knew it or Didn't know: one choice per question per session (the other is then disabled).
  const decide = (kind, mark, field) => {
    const q = player.current();
    if (!q || player.finished || ctx.decided.has(q)) return;
    ctx.decided.set(q, kind);
    mark(q);
    view.decided(kind);
    view.stats(bumpListenDay(field));
  };
  $('#lsn-knew').addEventListener('click', () => decide('knew', markKnewIt, 'k'));
  $('#lsn-dk').addEventListener('click', () => decide('dk', markDidntKnow, 'f'));
  unkeys = bindListenKeys(player);
}
