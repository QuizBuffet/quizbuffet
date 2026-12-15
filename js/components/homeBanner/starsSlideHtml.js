// Inner markup of the stars-and-stripes slide (U.S. Citizenship Test) of the home banner.
// The art is decoration only (aria-hidden) and is drawn and animated by css/style.css:
// usj-sky: the star field, three layers that twinkle out of step; usj-glints: stars that catch
// a four-point glint; usj-sheen: a band of light with glitter that crosses now and then;
// usj-ribbon: the red and white stripes waving along the foot; usj-spark: glints on the title.
import { t } from '../../i18n/t.js';

export function starsSlideHtml() {
  return `
            <span class="hb-art usj-sky" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="hb-art usj-sheen" aria-hidden="true"><i></i></span>
            <span class="hb-art usj-glints" aria-hidden="true">${'<b></b>'.repeat(10)}</span>
            <span class="hb-art usj-ribbon" aria-hidden="true"><i></i></span>
            <strong class="hb-title usj-title">${t('home.featuredTest.title')}<span class="usj-spark" aria-hidden="true"><b></b><b></b><b></b></span></strong>
            <span class="hb-sub usj-sub">${t('home.featuredTest.sub')}</span>
            <span class="hb-cta usj-cta">${t('home.featuredTest.cta')} <span class="hb-arrow" aria-hidden="true">→</span></span>
            <span class="hb-note usj-note">${t('home.featuredTest.note')}</span>`;
}
