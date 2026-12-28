// Inner markup of the US Road Signs Practice Test slide of the home banner, in highway guide-sign
// green with a white inset border. The art (aria-hidden decoration) is two of our own sign drawings
// from icons/signs/small/ (200px copies of the same owner photos, 8 to 10 KB; STOP and a curve warning); css/style.css places them and sways them a little.
// questions and signs come from the slide's entry in js/data/homeSlides.js (real bank numbers).
import { t } from '../../i18n/t.js';

const sign = (id, cls) =>
  `<img class="${cls}" src="/icons/signs/small/${id}.svg" alt="" width="100" height="100" loading="lazy" decoding="async">`;

export function roadSignsSlideHtml(slide = {}) {
  return `
            <span class="hb-art rs-art" aria-hidden="true">${sign('r1-1', 'rs-stop')}${sign('w1-2', 'rs-warn')}</span>
            <span class="hb-kicker rs-kicker">${t('home.banner.signs.kicker')}</span>
            <strong class="hb-title rs-title">${t('home.banner.signs.title')}</strong>
            <span class="hb-sub rs-note">${t('home.banner.signs.note', { questions: slide.questions, signs: slide.signs })}</span>
            <span class="hb-cta rs-cta">${t('home.banner.signs.cta')} <span class="hb-arrow" aria-hidden="true">→</span></span>`;
}
