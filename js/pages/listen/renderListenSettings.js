// Listen settings: thinking pause, speed, voice (the installed voices for the test's language,
// or the phone default) and keep the screen on. Every change is stored at once (qb_listen) and
// used from the next sentence read. Drawn again when the voice list arrives late.
import { LISTEN } from './listenOptions.js';
import { saveListenPrefs } from './saveListenPrefs.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { t } from '../../i18n/t.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function renderListenSettings(el, ctx, onVoice) {
  const p = ctx.prefs;
  const opt = (v, label, on) => `<option value="${esc(v)}"${on ? ' selected' : ''}>${esc(label)}</option>`;
  const voices = ctx.voices.map(v => opt(v.voiceURI, `${v.name} (${v.lang})`, ctx.voice?.voiceURI === v.voiceURI)).join('');
  el.innerHTML = `<div class="lsn-field"><label for="lsn-pause">${t('listen.pauseLabel')}</label>
      <select id="lsn-pause">${LISTEN.PAUSES.map(s => opt(s, t('listen.seconds', { count: s }), s === p.pause)).join('')}</select></div>
    <div class="lsn-field"><label for="lsn-rate">${t('listen.speed')}</label>
      <select id="lsn-rate">${LISTEN.RATES.map(r => opt(r, t('listen.rate', { rate: fmtNum(r) }), r === p.rate)).join('')}</select></div>
    <div class="lsn-field"><label for="lsn-voice">${t('listen.voice')}</label>
      <select id="lsn-voice"${ctx.voices.length ? '' : ' disabled'}>${voices || opt('', t('listen.voiceDefault'), true)}</select></div>
    <div class="lsn-field lsn-check"><input type="checkbox" id="lsn-wake"${p.wake ? ' checked' : ''}${ctx.wake.supported ? '' : ' disabled'}>
      <label for="lsn-wake">${t('listen.wake')}</label></div>
    <p class="lsn-hint">${t(ctx.wake.supported ? 'listen.wakeTip' : 'listen.wakeNo')}</p>`;

  const save = () => saveListenPrefs(p);
  el.querySelector('#lsn-pause').addEventListener('change', e => { p.pause = Number(e.target.value); save(); });
  el.querySelector('#lsn-rate').addEventListener('change', e => { p.rate = Number(e.target.value); save(); });
  el.querySelector('#lsn-voice').addEventListener('change', e => {
    p.voices = { ...p.voices, [ctx.lang]: e.target.value };
    save();
    onVoice();
  });
  el.querySelector('#lsn-wake').addEventListener('change', e => {
    p.wake = e.target.checked;
    save();
    if (!p.wake) ctx.wake.off();
    else if (ctx.player?.playing) ctx.wake.on();
  });
}
