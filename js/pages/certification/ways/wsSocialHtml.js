// The Make it social card of "Ways to study": a navy card table with a cream room ticket (the
// code left blank: no room exists until someone starts one) and the four answer tiles A to D in
// the game's colours. The pill states the real player rule; no sample players or avatars.
// Start a room plays the social mode on the mixed quiz; Join a room opens /party/.
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { t } from '../../../i18n/t.js';

export function wsSocialHtml(cert) {
  const tiles = ['A', 'B', 'C', 'D'].map((l, i) => `<span class="ws-st ws-st-${i}"><i>${l}</i></span>`).join('');
  const join = `/party/${cert.lang && cert.lang !== 'en' ? `?lang=${cert.lang}` : ''}`;
  return `<article class="ws-card ws-social">
      <div class="ws-card-top"><h3 class="ws-h">${t('mode.social')}</h3><span class="ws-pill ws-pill-dark">${t('cert.pvPlayers')}</span></div>
      <div class="ws-room" aria-hidden="true"><span class="ws-ticket"><span class="ws-ticket-k">${t('party.code')}</span><span class="ws-slots"><i></i><i></i><i></i><i></i></span></span>${tiles}</div>
      <div class="ws-card-foot"><p class="ws-line">${t('cert.waysSocialLine')} <a class="ws-join" href="${join}">${t('cert.pvJoinRoom')}</a></p>
        <a class="ws-cta ws-cta-green" href="${modeLaunchUrl('social', cert.slug)}" data-mode="social">${t('cert.pvStartRoom')} <span aria-hidden="true">→</span></a></div>
    </article>`;
}
