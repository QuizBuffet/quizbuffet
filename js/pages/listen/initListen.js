// Listen mode (?mode=listen on a quiz URL, see "Listen mode" in CLAUDE.md): the phone reads a
// shuffled session of the test's questions aloud, each with its four choices, a pause to think,
// then the right answer and why. One domain, or on /<cert>/mix/ every domain of the cert.
// Web Speech API only (no server, nothing recorded); never writes practice progress. Plays in
// the full-screen game frame; Exit, Escape and Back stop speech and return to the test page.
import { setMeta } from '../../components/meta/setMeta.js';
import { setJsonLd } from '../../components/meta/setJsonLd.js';
import { loadDomain } from '../../loader/loadDomain.js';
import { loadAllDomains } from '../../loader/loadAllDomains.js';
import { openGameScreen } from '../../components/gameScreen/openGameScreen.js';
import { certLocale } from '../../i18n/certLocale.js';
import { t } from '../../i18n/t.js';
import { listenCss } from './listenCss.js';
import { listenViewHtml } from './listenViewHtml.js';
import { listenControlsHtml } from './listenControlsHtml.js';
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
    prefs: getListenPrefs(), heard: new Set(), known: new Set(),
    canSpeak: !!synth, voices: [], voice: null, voicesKnown: false, ended: false,
    speaker: synth ? createSpeaker() : { say() {}, stop() {} },
    wake: createWakeLock(),
  };
  ctx.voiceOpts = () => ({ lang: ctx.voice?.lang || ctx.locale, voice: ctx.voice, rate: ctx.prefs.rate });

  listenCss();
  const main = document.querySelector('#app main');
  main.innerHTML = listenViewHtml();
  let player = null;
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
    title: t('mode.listen'), backLink, onExit: stopAll, onClose: stopAll,
    stepOf: () => (player ? player.index : -1), shrink: '.lsn-script',
  });
  const count = document.createElement('span');
  count.className = 'lsn-count';
  gs.info.appendChild(count);
  main.insertAdjacentHTML('beforeend', listenControlsHtml());
  const note = main.querySelector('#lsn-note');
  const setBody = main.querySelector('#lsn-set-body');
  // data-tip marks the plain tip (a text compare breaks once a browser translates the page).
  const showNote = () => { const s = listenNoteText(ctx); note.textContent = s; note.dataset.tip = s === t('listen.tip') ? '1' : ''; };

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
  function refreshVoices() {
    pickNow();
    renderListenSettings(setBody, ctx, pickNow);
    showNote();
  }
  synth?.addEventListener?.('voiceschanged', refreshVoices);
  refreshVoices();
  setTimeout(() => { if (stopped) return; ctx.voicesKnown = true; refreshVoices(); }, 2500);

  const pool = isMix ? await loadAllDomains(certMeta)
    : (await loadDomain(certMeta.slug, domainSlug, certMeta)).map(q => ({ ...q, _storageKey: scope }));
  if (stopped) return;
  if (!pool.length) {
    main.querySelector('#lsn-script').innerHTML = `<p>${t('quiz.noQuestions')} <a href="${backLink}">${t('common.back')}</a></p>`;
    return;
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  ctx.list = pool;
  const view = createListenView(main, ctx);
  player = createListenPlayer(ctx, view);
  ctx.player = player;
  ctx.qi = () => player.index;
  player.load(0);
  view.playing(false);

  const playBtn = main.querySelector('#lsn-play');
  playBtn.disabled = !ctx.canSpeak;
  playBtn.addEventListener('click', () => {
    if (note.dataset.tip === '1') note.hidden = true;
    player.toggle();
  });
  main.querySelector('#lsn-next').addEventListener('click', () => player.next());
  main.querySelector('#lsn-prev').addEventListener('click', () => player.prev());
  main.querySelector('#lsn-dk').addEventListener('click', () => {
    const q = player.current();
    if (!q || ctx.known.has(q)) return;
    ctx.known.add(q);
    markDidntKnow(q);
    view.known(true);
  });
  unkeys = bindListenKeys(player);
}
