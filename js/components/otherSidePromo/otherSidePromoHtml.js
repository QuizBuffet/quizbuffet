// The home page card that announces the Other Side (owner 2026-12-28), right above the "ways to
// study" board. One link to the hub with data-side-to, so it plays the side switch like the nav
// link. js/app.js puts it in the home shell and build-seo.mjs writes the same output into the
// static index.html between the home-os markers (owner: it has to say what is over there, so it
// names the open skills and a few coming soon), so the two never drift. Theme tokens, styled like
// the site's other cards (owner: the navy and gold version "looks out of place like an ad"); CSS is
// the "Other Side card (home)" block.
import { OTHER_SIDE } from '../../data/otherSide.js';
import { t } from '../../i18n/t.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// coming-soon skills named on the card; the rest are counted ("and 14 more")
const SOON_NAMED = ['mental-math', 'chess', 'piano', 'maps'];

export function otherSidePromoHtml() {
  const name = g => esc(t(`os.game.${g.id}`));
  const live = OTHER_SIDE.GAMES.filter(g => g.href);
  const soon = OTHER_SIDE.GAMES.filter(g => !g.href);
  const named = soon.filter(g => SOON_NAMED.includes(g.id));
  const more = soon.length - named.length;
  return `<section class="osp" id="home-os" aria-labelledby="osp-h">
          <a class="osp-link" href="${OTHER_SIDE.HUB}" data-side-to="other">
            <span class="osp-art"><img src="/icons/skills/other-side-sq240.webp" srcset="/icons/skills/other-side-sq120.webp 120w, /icons/skills/other-side-sq240.webp 240w" sizes="(max-width: 719px) 72px, 112px" width="240" height="240" alt="" loading="lazy" decoding="async"></span>
            <span class="osp-copy">
              <span class="osp-kicker">${esc(t('osPromo.kicker'))} <span class="osp-beta">${esc(t('career.beta'))}</span></span>
              <h2 class="osp-title" id="osp-h">${esc(t('osPromo.title'))}</h2>
              <span class="osp-line">${esc(t('osPromo.line'))}</span>
              <span class="osp-has"><b>${esc(t('osPromo.openLabel'))}</b> ${live.map(name).join(' · ')}</span>
              <span class="osp-has"><b>${esc(t('osPromo.soonLabel'))}</b> ${named.map(name).join(' · ')}${more ? ` ${esc(t('osPromo.more', { n: more }))}` : ''}</span>
              <span class="osp-cta">${esc(t('osPromo.cta'))}<span aria-hidden="true"> →</span></span>
            </span>
          </a>
        </section>`;
}
