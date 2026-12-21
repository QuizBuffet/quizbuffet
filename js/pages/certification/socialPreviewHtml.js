// "Make it social" preview card: how a room works in three steps (no sample players: nothing on
// this card pretends to be a real game), then Start a room (the social mode on the mixed quiz)
// and Join a room (/party/, where friends type the host's code).
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { t } from '../../i18n/t.js';

export function socialPreviewHtml(cert) {
  const steps = ['cert.pvSocial1', 'cert.pvSocial2', 'cert.pvSocial3'].map(k => `<li>${t(k)}</li>`).join('');
  return `<article class="cp-pv cp-pv-social">
      <div class="cp-pv-head"><h2 class="cp-pv-title">${t('mode.social')}</h2></div>
      <div class="cp-pv-box">
        <p class="cp-pv-kick">${t('cert.pvHowRoom')} · ${t('cert.pvPlayers')}</p>
        <ol class="cp-pv-steps">${steps}</ol>
      </div>
      <div class="cp-pv-btns">
        <a class="cp-btn cp-btn-paper" href="${modeLaunchUrl('social', cert.slug)}" data-mode="social">${t('cert.pvStartRoom')}</a>
        <a class="cp-btn cp-btn-line" href="/party/${cert.lang && cert.lang !== 'en' ? `?lang=${cert.lang}` : ''}">${t('cert.pvJoinRoom')}</a>
      </div>
    </article>`;
}
