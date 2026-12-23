// Markup of the home page's one banner slot: every slide of js/data/homeSlides.js side by side
// in a scroll-snap track, each one a link. js/app.js puts it in the home shell and build-seo.mjs
// copies the same output (with inlineScript) into the static index.html between the home-banner
// markers, so the pre-rendered and in-app versions never drift. Returns '' with no slides.
// Without JS the first slide shows and the others are reached by swiping or tabbing; the dots
// and the auto-advance come from initHomeBanner.js.
import { HOME_SLIDES } from '../../data/homeSlides.js';
import { t } from '../../i18n/t.js';
import { starsSlideHtml } from './starsSlideHtml.js';
import { toeflSlideHtml } from './toeflSlideHtml.js';
import { roadSignsSlideHtml } from './roadSignsSlideHtml.js';
import { secplusSlideHtml } from './secplusSlideHtml.js';
import { codesSlideHtml } from './codesSlideHtml.js';
import { citizenshipSlideHtml } from './citizenshipSlideHtml.js';
import { countdownSlideHtml } from './countdownSlideHtml.js';
import { revealDatedSlides } from './revealDatedSlides.js';

const LOOKS = {
  'stars-and-stripes': { cls: 'hb-usj', html: starsSlideHtml },
  toefl: { cls: 'hb-tf', html: toeflSlideHtml },
  'road-signs': { cls: 'hb-rs', html: roadSignsSlideHtml },
  secplus: { cls: 'hb-sp', html: secplusSlideHtml },
  codes: { cls: 'hb-rdo', html: codesSlideHtml },
  citizenship: { cls: 'hb-ctz', html: citizenshipSlideHtml },
  countdown: { cls: 'ny', html: countdownSlideHtml },
};

export function homeBannerHtml({ inlineScript = false } = {}) {
  const slides = HOME_SLIDES.filter(s => LOOKS[s.look]);
  if (!slides.length) return '';
  const dated = slides.some(s => s.from || s.until);
  const attr = (name, value) => (value ? ` data-${name}="${value}"` : '');
  const items = slides.map(s => `
          <a class="hb-slide ${LOOKS[s.look].cls}" href="${s.href}"${attr('from', s.from)}${attr('to', s.to)}${attr('until', s.until)}${s.from || s.until ? ' hidden' : ''}>${LOOKS[s.look].html(s)}
          </a>`).join('');
  const script = inlineScript && dated
    ? `\n        <script>(${revealDatedSlides})(document.getElementById('home-banner'));</script>`
    : '';
  return `
        <section class="hb" id="home-banner" aria-roledescription="carousel" aria-label="${t('home.banner.label')}">
          <div class="hb-track">${items}
          </div>
          <div class="hb-dots" hidden></div>
        </section>${script}`;
}
