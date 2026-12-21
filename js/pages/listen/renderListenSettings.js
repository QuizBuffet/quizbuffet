// Listen settings in the sheet: Time to think and Speed as chips (aria-pressed), the voice (the
// good installed voices for the test's language, or the phone default), and Keep the screen on
// as a switch. Every change is stored at once (qb_listen) and used from the next part read;
// onChange redraws the status and minutes lines. The voice list arriving late only refills the
// select (voiceOptionsHtml.js), so focus inside the sheet is never lost.
import { LISTEN } from './listenOptions.js';
import { saveListenPrefs } from './saveListenPrefs.js';
import { voiceOptionsHtml } from './voiceOptionsHtml.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { t } from '../../i18n/t.js';

export function renderListenSettings(el, ctx, { onChange, onVoice }) {
  const p = ctx.prefs;
  const chips = (id, key, values, label, on, hint = '') => `<div class="lsn-field">
      <p class="lsn-flabel" id="${id}-l">${t(key)}</p>
      <div class="lsn-chips" id="${id}" role="group" aria-labelledby="${id}-l">${values.map(v => `<button type="button" class="lsn-chip" data-v="${v}" aria-pressed="${v === on}">${label(v)}</button>`).join('')}</div>
      ${hint ? `<p class="lsn-hint">${t(hint)}</p>` : ''}</div>`;
  el.innerHTML = `${chips('lsn-pause', 'listen.pauseLabel', LISTEN.PAUSES, s => t('listen.secondsShort', { secs: fmtNum(s) }), p.pause, 'listen.pauseHint')}
    ${chips('lsn-rate', 'listen.speed', LISTEN.RATES, r => t('listen.rate', { rate: fmtNum(r) }), p.rate)}
    <div class="lsn-field"><label class="lsn-flabel" for="lsn-voice">${t('listen.voice')}</label>
      <select id="lsn-voice"${ctx.voices.length ? '' : ' disabled'}>${voiceOptionsHtml(ctx)}</select>
      <p class="lsn-hint">${t('listen.voiceNote')}</p></div>
    <div class="lsn-wake"><input type="checkbox" role="switch" id="lsn-wake"${p.wake ? ' checked' : ''}${ctx.wake.supported ? '' : ' disabled'}>
      <div><label for="lsn-wake">${t('listen.wake')}</label><p class="lsn-hint">${t(ctx.wake.supported ? 'listen.wakeTip' : 'listen.wakeNo')}</p></div></div>`;

  const save = () => { saveListenPrefs(p); onChange(); };
  const bindChips = (id, set) => el.querySelector(`#${id}`).addEventListener('click', e => {
    const b = e.target.closest('.lsn-chip');
    if (!b) return;
    set(Number(b.dataset.v));
    for (const c of b.parentElement.children) c.setAttribute('aria-pressed', String(c === b));
    save();
  });
  bindChips('lsn-pause', v => { p.pause = v; });
  bindChips('lsn-rate', v => { p.rate = v; });
  el.querySelector('#lsn-voice').addEventListener('change', e => {
    p.voices = { ...p.voices, [ctx.lang]: e.target.value };
    onVoice();
    save();
  });
  el.querySelector('#lsn-wake').addEventListener('change', e => {
    p.wake = e.target.checked;
    save();
    if (!p.wake) ctx.wake.off();
    else if (ctx.player?.playing) ctx.wake.on();
  });
}
