// Inner markup of the stars-and-stripes slide (U.S. Citizenship Test) of the home banner.
import { t } from '../../i18n/t.js';

export function starsSlideHtml() {
  return `
            <span class="usj-band" aria-hidden="true"></span>
            <strong class="hb-title usj-title">${t('home.featuredTest.title')}</strong>
            <span class="usj-sub">${t('home.featuredTest.sub')}</span>
            <span class="hb-cta usj-cta">${t('home.featuredTest.cta')} <span aria-hidden="true">→</span></span>
            <span class="usj-note">${t('home.featuredTest.note')}</span>`;
}
